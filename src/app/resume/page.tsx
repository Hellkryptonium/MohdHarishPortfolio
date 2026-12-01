import { redirect } from 'next/navigation';
import { resumeUrl } from '@/lib/site';

export default function ResumePage() {
  redirect(resumeUrl);
}
