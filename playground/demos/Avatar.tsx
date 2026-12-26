import { Avatar, AvatarGroup } from "@novix-ui/react";

export default function Demo() {
  return (
    <AvatarGroup>
      <Avatar name="Maya Stone" status="online" />
      <Avatar name="Leo Park" status="busy" />
      <Avatar name="Nina Lake" status="away" />
    </AvatarGroup>
  );
}
