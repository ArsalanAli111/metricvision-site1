
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import PageLayout from '@/components/layout/page-layout';


function ClientsPageContent() {
    const clients = [
        { name: 'Innovate Corp', industry: 'Technology', avatarSeed: 'innovate' },
        { name: 'HealthFirst', industry: 'Healthcare', avatarSeed: 'health' },
        { name: 'Global Retail', industry: 'E-commerce', avatarSeed: 'retail' },
        { name: 'FinSecure', industry: 'Finance', avatarSeed: 'finance' },
        { name: 'LogiTrack', industry: 'Logistics', avatarSeed: 'logistics' },
        { name: 'BuildIt', industry: 'Construction', avatarSeed: 'buildit' },
    ];
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Our Clients</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              We are proud to partner with industry leaders to turn their data into decisions.
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 text-center">
              {clients.map(client => (
                <div key={client.name} className="flex flex-col items-center gap-3">
                    <Avatar className="h-20 w-20">
                        <AvatarImage src={`https://picsum.photos/seed/${client.avatarSeed}/100`} />
                        <AvatarFallback>{client.name.substring(0, 2)}</AvatarFallback>
                    </Avatar>
                    <p className="font-semibold">{client.name}</p>
                    <p className="text-sm text-muted-foreground">{client.industry}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function ClientsPage() {
    return (
        <PageLayout>
            <ClientsPageContent />
        </PageLayout>
    )
}
