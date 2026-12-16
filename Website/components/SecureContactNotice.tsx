import { SECURE_CONTACT_NOTICE } from "@/lib/secure-contact";

type SecureContactNoticeProps = {
  id?: string;
  className?: string;
};

/** Asks visitors not to send sensitive personal data by ordinary e-mail or form */
export function SecureContactNotice({ id, className }: SecureContactNoticeProps) {
  return (
    <p id={id} className={className}>
      {SECURE_CONTACT_NOTICE}
    </p>
  );
}
