const baseUrl =  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3001";
 
export async function data() {
   
 const res = await fetch(`${baseUrl}/assets/json/articles.json`);
 if (!res.ok) {
 throw new Error('Failed to fetch data from some data'
 );
 }
 return res.json();
}
 