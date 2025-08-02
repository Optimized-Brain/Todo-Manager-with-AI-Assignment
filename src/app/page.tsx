import { TodoList } from '@/components/TodoList';
import { AskAi } from '@/components/AskAi';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-background p-4 sm:p-8 md:p-12">
      <div className="w-full max-w-3xl space-y-8">
        <header className="text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-primary font-headline">Simpletik</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Your simple and smart to-do list.
          </p>
        </header>
        <TodoList />
        <AskAi />
      </div>
    </main>
  );
}
