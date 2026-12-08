export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter flex flex-col gap-8">{children}</div>;
}
