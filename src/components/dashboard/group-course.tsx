import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

const participantAvatars = [
  'https://picsum.photos/id/10/40/40',
  'https://picsum.photos/id/20/40/40',
  'https://picsum.photos/id/30/40/40',
  'https://picsum.photos/id/40/40/40',
];

export function GroupCourse() {
  return (
    <Card className="flex h-full flex-col rounded-2xl shadow-sm transition-all hover:shadow-md">
      <CardHeader className="relative h-40 w-full">
        <Image
          src="https://picsum.photos/600/200"
          alt="Course background"
          layout="fill"
          objectFit="cover"
          className="rounded-t-2xl"
          data-ai-hint="learning online"
        />
      </CardHeader>
      <CardContent className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold">Group Course</h3>
        <p className="text-sm text-muted-foreground">
          Master new phrases and improve your fluency with our interactive group lessons.
        </p>
        <div className="my-6 flex -space-x-2 overflow-hidden">
          {participantAvatars.map((src, index) => (
            <Avatar key={index} className="inline-block h-8 w-8 rounded-full ring-2 ring-white">
               <Image src={src} alt={`Participant ${index + 1}`} width={32} height={32} data-ai-hint="person" />
              <AvatarFallback>P{index + 1}</AvatarFallback>
            </Avatar>
          ))}
          <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-muted text-xs font-medium ring-2 ring-white">
            +5
          </div>
        </div>

        <div className="mt-auto">
          <div className="mb-2 flex justify-between text-sm">
            <span className="font-medium">Progress</span>
            <span className="font-bold">4/10</span>
          </div>
          <Progress value={40} className="mb-4 h-2" />
          <Button className="w-full bg-gray-900 text-white hover:bg-gray-800" size="lg">
            Continue learning
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
