import Plus from '@/app/assets/icons/Plus';
import { Button } from 'flowbite-react';
import Link from 'next/link';

export default function NewPostButton() {
  return (
    <div className="fixed bottom-0 right-0 p-4">
      <Link href="/posts/new">
        <Button>
          <Plus className="mr-2 h-5 w-5" />
          New Post
        </Button>
      </Link>
    </div>
  );
}
