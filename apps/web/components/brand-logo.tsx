import Image from 'next/image';

/** Shared round seal used across the workspace and public pages. */
export function BrandLogo() {
  return (
    <span className="brand-logo" aria-hidden="true">
      <Image
        src="/erechno-seal.png"
        alt=""
        width={1280}
        height={1280}
        sizes="48px"
        className="brand-logo-image"
      />
    </span>
  );
}
