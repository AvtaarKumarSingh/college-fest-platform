import { redirect } from 'next/navigation';

export default function SuccessRedirectPage() {
  redirect('/registration/confirmation');
}
