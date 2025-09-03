
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import PageLayout from '@/components/layout/page-layout';


function PartnersDirectoryPageContent() {
    const partners = [
        { name: 'Data Solutions Inc.', tier: 'Elite', specialty: 'Enterprise BI', avatar: 'https://picsum.photos/seed/partner1/100' },
        { name: 'Analytics Co.', tier: 'Premium', specialty: 'Marketing Analytics', avatar: 'https://picsum.photos/seed/partner2/100' },
        { name: 'Cloud Integrators', tier: 'Premium', specialty: 'Data Integration', avatar: 'https://picsum.photos/seed/partner3/100' },
        { name: 'SMB Consultants', tier: 'Associate', specialty: 'Small Business', avatar: 'https://picsum.photos/seed/partner4/100' },
        { name: 'BI Experts', tier: 'Associate', specialty: 'Dashboard Design', avatar: 'https://picsum.photos/seed/partner5/100' },
    ];

  return (
    <div className="bg-muted/40">
      <div className="container mx-auto max-w-screen-lg px-4 py-12 md:py-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="p-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Partner Directory</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Find a certified MetricVision LMS partner to help you with your data needs.
            </p>
            <div className="relative mx-auto mt-6 max-w-md">
                <Input placeholder="Search partners by name or specialty..." className="h-11 pl-10" />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent className="p-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {partners.map(partner => (
                <Card key={partner.name} className="overflow-hidden">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <Avatar className="h-12 w-12">
                        <AvatarImage src={partner.avatar} />
                        <AvatarFallback>{partner.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <CardTitle className="text-lg">{partner.name}</CardTitle>
                        <Badge variant={partner.tier === 'Elite' ? 'default' : 'secondary'}>{partner.tier} Partner</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Specialty: {partner.specialty}</p>
                    <Button variant="outline" className="mt-4 w-full">View Profile</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function PartnersDirectoryPage() {
    return (
        <PageLayout>
            <PartnersDirectoryPageContent />
        </PageLayout>
    )
}
