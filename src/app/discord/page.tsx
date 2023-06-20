import { redirect } from "next/navigation";

export default function () {
	redirect(process.env.DISCORD_INVITE_LINK!);
}
