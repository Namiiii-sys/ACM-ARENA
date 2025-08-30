import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-6">🎮 Games Hub</h1>

      <div className="grid gap-4">
        <Link href="/games/code-breaker">
          <span className="px-4 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 cursor-pointer">
            Play CodeBreaker
          </span>
        </Link>

        <Link href="/games/cypher-quest">
          <span className="px-4 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600 cursor-pointer">
            Play CypherQuest
          </span>
        </Link>

        <Link href="/games/emoji-tech">
          <span className="px-4 py-2 bg-purple-500 text-white rounded-xl hover:bg-purple-600 cursor-pointer">
            Play EmojiTech
          </span>
        </Link>
      </div>
    </main>
  );
}
