import { InfoIcon } from 'lucide-react';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';

import { ToastDemo } from './toast-demo';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

export default function Home() {
  return (
    <div className="p-4">
      <div className="flex flex-col gap-y-4">
        <div>
          <Button variant="elevated">I am a button</Button>
        </div>
        <div>
          <Input placeholder="I am an input" />
        </div>
        <div>
          <Progress value={50} />
        </div>
        <div>
          <Textarea placeholder="I am a textarea" />
        </div>
        <div>
          <Checkbox />
        </div>
        <div>
          <Alert>
            <InfoIcon />
            <AlertTitle>I am an alert</AlertTitle>
            <AlertDescription>This is a description of the alert.</AlertDescription>
          </Alert>
        </div>
        <div>
          <ToastDemo />
        </div>
        <div>
          <Tooltip>
            <TooltipTrigger render={<Button variant="elevated" />}>Hover Me</TooltipTrigger>
            <TooltipContent
              side="bottom"
              align="start"
              sideOffset={8}
            >
              I am a tooltip
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
    </div>
  );
}
