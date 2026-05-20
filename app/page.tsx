

export default function Home() {
 return (
  <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
    <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl bg-gradient-to-r from-foreground via-muted-foreground to-foreground bg-clip-text text-transparent">
      Ghost AI
    </h1>
    <p className="mx-auto mt-4 max-w-[500px] text-muted-foreground text-sm">
      A powerful AI-assisted development workspace. Toggle the project sidebar on the top left to manage your files.
    </p>
  </div>
 ) 
}
