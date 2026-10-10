import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default function DiscordPage() {
	redirect(process.env.DISCORD_INVITE_LINK!);
}
