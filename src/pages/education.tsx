import RnDWindow from "@/components/window";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { windowProps } from "@/types/main";
import { Baby, GraduationCap, School, Microscope } from "lucide-react";

const nav = [
  { name: "Primary", icon: Baby },
  { name: "Secondary", icon: School },
  { name: "Undergraduate", icon: GraduationCap },
  { name: "Postgraduate", icon: Microscope },
];

const Content = () => (
  <>
    <p>Primary</p>
    <Card>
      <CardHeader>
        <CardTitle>Asoka Vidyalaya</CardTitle>
        <CardDescription>Colombo 10</CardDescription>
        <CardAction className="text-sm">2003 - 2009</CardAction>
        <Separator />
      </CardHeader>
      <CardContent>
        <p className="italic">In 2007, Completed Grade 5 Scholarship Examination.</p>
      </CardContent>
    </Card>
    <p>Secondary</p>
    <Card>
      <CardHeader>
        <CardTitle>Ananda College</CardTitle>
        <CardDescription>Colombo 10</CardDescription>
        <CardAction className="text-sm">2009 - 2017</CardAction>
        <Separator />
      </CardHeader>
      <CardContent>
        <p className="italic">In 2013, Completed G.C.E. (O/L) Examination.</p>
        <p className="italic">In 2017, Passed the G.C.E. (A/L) Examination with a Z-Score of 1.1647.</p>
      </CardContent>
    </Card>
    <p>Undergraduate</p>
    <Card>
      <CardHeader>
        <CardTitle>General Sir John Kotelawala Defense University</CardTitle>
        <CardDescription>Ratmalana</CardDescription>
        <CardAction className="text-sm">2018 - 2022</CardAction>
        <Separator />
      </CardHeader>
      <CardContent>
        <p className="italic">Completed the 4-year Bachelor of Science degree specializing in Mechatronics Engineering with a 3.21 GPA.</p>
      </CardContent>
    </Card>
    <p>Postgraduate</p>
    <Card>
      <CardHeader>
        <CardTitle>University of Moratuwa</CardTitle>
        <CardDescription>Katubedda</CardDescription>
        <CardAction className="text-sm">2024 - 2026</CardAction>
        <Separator />
      </CardHeader>
      <CardContent>
        <p className="italic">Following a 2-year Master of Science degree specializing in Industrial Automation.</p>
      </CardContent>
    </Card>
  </>
);

const Education = ({
  nodeRef,
  hideWindow,
  bringToFront,
  zIndex,
}: windowProps) => {
  return (
    <RnDWindow
      nodeRef={nodeRef}
      hideWindow={hideWindow}
      bringToFront={bringToFront}
      zIndex={zIndex}
      sidebarData={nav}
      title="My Education"
      content={<Content />}
    />
  );
};

export default Education;
