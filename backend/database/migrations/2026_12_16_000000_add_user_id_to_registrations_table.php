<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('registrations', function (Blueprint $table) {
            $table->foreignId('user_id')->nullable()->unique()->constrained()->nullOnDelete();
        });

        // Hubungkan data lama hanya bila email akun dan pendaftaran cocok tepat.
        DB::table('registrations')->whereNull('user_id')->orderBy('id')->get()->each(function ($registration) {
            $user = DB::table('users')->where('email', $registration->email)->first();
            if ($user && !DB::table('registrations')->where('user_id', $user->id)->exists()) {
                DB::table('registrations')->where('id', $registration->id)->update(['user_id' => $user->id]);
            }
        });

        // Pindahkan dokumen lama dari URL publik ke penyimpanan privat.
        DB::table('registrations')->whereNotNull('document_path')->pluck('document_path')->each(function ($path) {
            if (!Storage::disk('public')->exists($path)) {
                return;
            }
            if (!Storage::disk('local')->put($path, Storage::disk('public')->get($path))) {
                throw new RuntimeException("Dokumen gagal dipindahkan: {$path}");
            }
            Storage::disk('public')->delete($path);
        });
    }

    public function down(): void
    {
        Schema::table('registrations', fn (Blueprint $table) => $table->dropConstrainedForeignId('user_id'));
    }
};
