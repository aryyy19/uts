import { getRegistrationStatus } from "../utils/registrationStatus";

function RegistrationStatusBadge({ status }) {
  const { label, className } = getRegistrationStatus(status);

  return (
    <span className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${className}`}>
      {label}
    </span>
  );
}

export default RegistrationStatusBadge;
