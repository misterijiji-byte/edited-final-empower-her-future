import type { ComponentType } from "react";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

import { TikTokIcon } from "@/components/social-links";

type SocialLink = {
  label: string;
  href?: string;
  Icon: ComponentType<{ className?: string }>;
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/fathur-rahman-girl-child-empowerment-foundation-fargef/",
    Icon: Linkedin,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/fargef4?knvt=MTB5M2d1YXB0c2Nodg==",
    Icon: Instagram,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@fargeftagip?_r=1&_t=ZS-9BpjzmruDV2",
    Icon: TikTokIcon,
  },
  { label: "Facebook", Icon: Facebook },
  { label: "YouTube", Icon: Youtube },
];
