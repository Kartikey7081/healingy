import {
  
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Phone,
} from "lucide-react";
import {FaInstagram} from "react-icons/fa";
import Container from "@/components/common/Container";

export default function TopBar() {
  return (
    <div className="hidden border-b border-[var(--color-border)] bg-white lg:block">
      <Container>
        <div className="flex min-h-[60px] items-center justify-between gap-6 text-[13px] text-[var(--color-primary)]">
          <div className="flex items-center gap-7">
            <div className="flex items-center gap-2">
              <MapPin size={17} strokeWidth={1.6} />

              <span>101 E 129th St, East Chicago, IN 46312, US</span>
            </div>

            <div className="h-5 w-px bg-[var(--color-border)]" />

            <div className="flex items-center gap-2">
              <Mail size={17} strokeWidth={1.6} />

              <span>themesflat@gmail.com</span>
            </div>

            <div className="h-5 w-px bg-[var(--color-border)]" />

            <button
              type="button"
              className="flex items-center gap-1"
              aria-label="Select language"
            >
              EN
              <span className="text-xs">⌄</span>
            </button>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Phone size={17} strokeWidth={1.6} />

              <span className="font-semibold">
                1-555-678-8888
              </span>
            </div>

            <div className="h-5 w-px bg-[var(--color-border)]" />

            <div className="flex items-center gap-4">
              <MessageCircle size={17} strokeWidth={1.6} />
              <span className="font-semibold">𝕏</span>
              <FaInstagram size={17} strokeWidth={1.6} />
              <span className="font-semibold">S</span>
              <Send size={17} strokeWidth={1.6} />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}