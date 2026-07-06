export function SectionHeading({ children }: { children: string }) {
  return (
    <div className="sticky top-0 z-20 -mx-6 mb-8 bg-background/70 px-6 py-4 backdrop-blur lg:relative lg:top-auto lg:mx-0 lg:mb-10 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
      <h2 className="text-xs font-semibold tracking-widest text-foreground uppercase lg:hidden">
        {children}
      </h2>
      <h2 className="sr-only lg:not-sr-only lg:text-xs lg:font-semibold lg:tracking-widest lg:text-muted-foreground lg:uppercase">
        {children}
      </h2>
    </div>
  )
}
