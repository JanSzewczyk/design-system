import { Alert, AlertDescription, AlertTitle } from "~/components/alert";
import { Avatar, AvatarFallback } from "~/components/avatar";
import { AvatarGroup } from "~/components/avatar-group";
import { Badge } from "~/components/badge";
import { Button } from "~/components/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "~/components/card";
import { Checkbox } from "~/components/checkbox";
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from "~/components/field";
import { Input } from "~/components/input";
import { Progress } from "~/components/progress";
import { Separator } from "~/components/separator";
import { Status, StatusIndicator, StatusLabel } from "~/components/status";
import { Switch } from "~/components/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/tabs";

const MEMBERS = ["AN", "JK", "EL", "PZ", "TS", "OL"];

function InviteCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Invite a teammate</CardTitle>
        <CardDescription>They get an email with a link to the project.</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="showcase-name">Name</FieldLabel>
            <Input id="showcase-name" placeholder="Anna Nowak" />
          </Field>
          <Field>
            <FieldLabel htmlFor="showcase-email">Email</FieldLabel>
            <Input id="showcase-email" placeholder="anna@example.com" type="email" />
            <FieldDescription>Use their work address.</FieldDescription>
          </Field>
          <Field orientation="horizontal">
            <Checkbox id="showcase-can-invite" />
            <FieldLabel htmlFor="showcase-can-invite">Let them invite others</FieldLabel>
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter className="gap-2">
        <Button>Send invite</Button>
        <Button variant="outline">Cancel</Button>
      </CardFooter>
    </Card>
  );
}

function ReleaseCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Release 2.4</CardTitle>
        <CardDescription>18 of 24 tasks are done.</CardDescription>
        <CardAction>
          <Status variant="primary">
            <StatusIndicator />
            <StatusLabel>In progress</StatusLabel>
          </Status>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Progress aria-label="Release progress" value={75} />
        <div className="flex flex-wrap gap-2">
          <Badge>Design</Badge>
          <Badge variant="secondary">Frontend</Badge>
          <Badge variant="outline">Docs</Badge>
        </div>
        <Separator />
        <div className="flex items-center justify-between gap-4">
          <span className="text-muted-foreground text-sm">Team</span>
          <AvatarGroup max={5} size={40}>
            {MEMBERS.map((initials) => (
              <Avatar key={initials}>
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
            ))}
          </AvatarGroup>
        </div>
      </CardContent>
    </Card>
  );
}

function SettingsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>Choose what you hear about, and where.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="email">
          <TabsList>
            <TabsTrigger value="email">Email</TabsTrigger>
            <TabsTrigger value="push">Push</TabsTrigger>
          </TabsList>
          <TabsContent className="pt-2" value="email">
            <FieldGroup>
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldLabel htmlFor="showcase-mentions">Mentions</FieldLabel>
                  <FieldDescription>When someone mentions you in a comment.</FieldDescription>
                </FieldContent>
                <Switch defaultChecked id="showcase-mentions" />
              </Field>
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldLabel htmlFor="showcase-summary">Weekly summary</FieldLabel>
                  <FieldDescription>Every Monday morning.</FieldDescription>
                </FieldContent>
                <Switch id="showcase-summary" />
              </Field>
            </FieldGroup>
          </TabsContent>
          <TabsContent className="pt-2" value="push">
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor="showcase-push">Push notifications</FieldLabel>
                <FieldDescription>On every device where you are signed in.</FieldDescription>
              </FieldContent>
              <Switch id="showcase-push" />
            </Field>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

/** A few components working together, as the introduction of the Components page. */
export function ComponentShowcase() {
  return (
    <div className="grid items-start gap-4 md:grid-cols-2">
      <div className="grid gap-4">
        <InviteCard />
        <Alert>
          <AlertTitle>Two seats left</AlertTitle>
          <AlertDescription>Your plan covers ten people. Add seats before you invite more.</AlertDescription>
        </Alert>
      </div>
      <div className="grid gap-4">
        <ReleaseCard />
        <SettingsCard />
      </div>
    </div>
  );
}
