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
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1J1XWub7BW/",
    Icon: Facebook,
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@rahamaabubakar6437?si=-0JxVpfnz9YE0qkf",
    Icon: Youtube,
  },
];
