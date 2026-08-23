/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: the signup form posts straight to Mailchimp, so nothing here
  // needs a server. `next build` writes a plain out/ directory to upload.
  output: "export",
  // Static hosts serve /path/ as /path/index.html; without this, deep links 404.
  trailingSlash: true,
};

export default nextConfig;
