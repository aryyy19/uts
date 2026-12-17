<?php

namespace Tests\Feature;

use App\Models\Registration;
use App\Models\StudyProgram;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class PmbFlowTest extends TestCase
{
    use RefreshDatabase;

    private function registrationData(int $programId, string $email): array
    {
        return [
            'study_program_id' => $programId,
            'full_name' => 'Calon Mahasiswa',
            'email' => $email,
            'phone' => '081234567890',
            'birth_date' => '2005-01-01',
            'address' => 'Denpasar',
            'school_origin' => 'SMA Negeri 1',
        ];
    }

    public function test_account_registration_login_and_logout(): void
    {
        $this->postJson('/api/register', [
            'name' => 'Mahasiswa', 'email' => 'user@example.com',
            'password' => 'password123', 'password_confirmation' => 'password123',
            'role' => 'admin',
        ])->assertCreated()->assertJsonPath('user.role', 'user');

        $this->postJson('/api/register', [
            'name' => 'Duplikat', 'email' => 'user@example.com',
            'password' => 'password123', 'password_confirmation' => 'password123',
        ])->assertUnprocessable();

        $token = $this->postJson('/api/login', [
            'email' => 'user@example.com', 'password' => 'password123',
        ])->assertOk()->json('token');
        // Pisahkan session test dari request Bearer token berikutnya.
        Auth::guard('web')->logout();
        $this->withToken($token)->getJson('/api/user')->assertOk()->assertJsonPath('role', 'user');
        $this->withToken($token)->postJson('/api/logout')->assertOk();
        Auth::forgetGuards();
        $this->withToken($token)->getJson('/api/user')->assertUnauthorized();
    }

    public function test_user_can_only_see_their_own_registration_and_cannot_use_admin_endpoints(): void
    {
        $program = StudyProgram::create(['name' => 'Ilmu Komputer']);
        $user = User::factory()->create(['role' => 'user']);
        $other = User::factory()->create(['role' => 'user']);
        $otherRegistration = Registration::create($this->registrationData($program->id, $other->email) + ['user_id' => $other->id]);

        Sanctum::actingAs($user);
        $this->getJson('/api/my-registration')->assertOk()->assertJsonPath('data', null);
        $this->postJson('/api/registrations', $this->registrationData($program->id, 'wrong@example.com'))->assertUnprocessable();
        $this->postJson('/api/registrations', $this->registrationData($program->id, $user->email))->assertCreated();
        $this->getJson('/api/my-registration')->assertOk()->assertJsonPath('data.user_id', $user->id);
        $this->postJson('/api/registrations', $this->registrationData($program->id, 'second@example.com'))->assertStatus(409);
        $this->getJson('/api/registrations')->assertForbidden();
        $this->getJson("/api/registrations/{$otherRegistration->id}")->assertForbidden();
        $this->patchJson("/api/registrations/{$otherRegistration->id}/status", ['status' => 'accepted'])->assertForbidden();
        $this->deleteJson("/api/registrations/{$otherRegistration->id}")->assertForbidden();
    }

    public function test_admin_can_search_update_status_edit_and_delete(): void
    {
        $program = StudyProgram::create(['name' => 'Ilmu Komputer']);
        $registration = Registration::create($this->registrationData($program->id, 'student@example.com'));
        Sanctum::actingAs(User::factory()->create(['role' => 'admin']));

        $this->getJson('/api/registration-summary')->assertOk()->assertJsonPath('data.total', 1);
        $this->getJson('/api/registrations?search=student&status=pending&per_page=5')->assertOk()->assertJsonCount(1, 'data');
        $this->getJson("/api/registrations/{$registration->id}")->assertOk();
        $this->patchJson("/api/registrations/{$registration->id}/status", ['status' => 'accepted'])->assertOk();
        $this->patchJson("/api/registrations/{$registration->id}/status", ['status' => 'invalid'])->assertUnprocessable();
        $this->putJson("/api/registrations/{$registration->id}", array_merge($this->registrationData($program->id, 'student@example.com'), ['full_name' => 'Updated']))->assertOk();
        $this->deleteJson("/api/registrations/{$registration->id}")->assertOk();
        $this->assertDatabaseMissing('registrations', ['id' => $registration->id]);
    }

    public function test_document_upload_and_download_are_limited_to_owner_and_admin(): void
    {
        Storage::fake('local');
        $program = StudyProgram::create(['name' => 'Ilmu Komputer']);
        $owner = User::factory()->create(['role' => 'user']);
        Sanctum::actingAs($owner);
        $response = $this->post('/api/registrations', array_merge(
            $this->registrationData($program->id, $owner->email),
            ['document' => UploadedFile::fake()->create('ijazah.pdf', 100, 'application/pdf')]
        ));
        $response->assertCreated();
        $id = $response->json('data.id');
        $path = $response->json('data.document_path');
        Storage::disk('local')->assertExists($path);
        $download = $this->get("/api/registrations/{$id}/document")->assertOk();
        $this->assertSame(Storage::disk('local')->get($path), $download->streamedContent());

        Sanctum::actingAs(User::factory()->create(['role' => 'user']));
        $this->get("/api/registrations/{$id}/document")->assertForbidden();

        Sanctum::actingAs(User::factory()->create(['role' => 'admin']));
        $this->get("/api/registrations/{$id}/document")->assertOk();
    }

    public function test_user_sees_status_saved_by_admin(): void
    {
        $program = StudyProgram::create(['name' => 'Ilmu Komputer']);
        $owner = User::factory()->create(['role' => 'user']);
        $registration = Registration::create($this->registrationData($program->id, $owner->email) + ['user_id' => $owner->id]);

        Sanctum::actingAs(User::factory()->create(['role' => 'admin']));
        $this->patchJson("/api/registrations/{$registration->id}/status", ['status' => 'accepted'])->assertOk();

        Sanctum::actingAs($owner);
        $this->getJson('/api/my-registration')->assertOk()->assertJsonPath('data.status', 'accepted');
    }
}
