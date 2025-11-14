import dynamic from 'next/dynamic'

const DashboardLayoutClient = dynamic(() => import('./layout-client'), {
  ssr: false,
})

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardLayoutClient>{children}</DashboardLayoutClient>
}
