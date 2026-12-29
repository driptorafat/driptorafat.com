# driptorafat.com

সাধারণ HTML/CSS/JS পোর্টফোলিও সাইট — কোনো build বা install লাগে না।

## কন্টেন্ট বদলাবেন কীভাবে
সব লেখা, প্রজেক্ট, ছবি, লিংক আছে **`js/content.js`** ফাইলে। শুধু ওটাই এডিট করুন।

- নিজের ছবি: `images/me.jpg` রেখে `about.photo: "images/me.jpg"`
- ফটোগ্রাফি: ছবি `images/photos/xyz.jpg` এ রাখুন, ছোট কপি বানান: `sips -Z 900 images/photos/xyz.jpg --out images/photos/thumb/`, তারপর `photos` লিস্টে `file: "xyz.jpg"`
- প্রজেক্টের ছবি: `images/work/` এ রেখে `work` লিস্টে `image:` দিন
- ছবি ওয়েবে দেওয়ার আগে ছোট করে নিন (লম্বা দিকে ~2000px, JPG/WebP)

## লোকালি দেখা
```
python3 -m http.server 8000
```
তারপর http://localhost:8000

## অনলাইনে তোলা (ফ্রি)
Netlify / Cloudflare Pages / GitHub Pages — যেকোনোটায় এই ফোল্ডারটা আপলোড করুন,
তারপর driptorafat.com ডোমেইনটা কানেক্ট করে দিন।
