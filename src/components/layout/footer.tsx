import { Container } from '@/components/shared/container';
import { SocialLinks } from '@/components/shared/social-links';
import { siteConfig, socialLinks } from '@/config/content';

export function Footer() {
  return (
    <footer className='bg-primary-1 text-white'>
      <Container className='flex flex-col items-center justify-center gap-3 py-5 text-center text-xs md:h-20 md:flex-row md:justify-between md:py-0 md:text-sm'>
        <p className='order-2 md:order-1'>
          © {siteConfig.copyrightYear} {siteConfig.name}. All rights reserved.
        </p>

        <div className='order-1 md:order-2'>
          <SocialLinks items={socialLinks} />
        </div>
      </Container>
    </footer>
  );
}
