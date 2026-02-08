export const getData = async () => {
    const res = await fetch("/data/articles.json");
  
    if (!res.ok) {
      throw new Error("Kunne ikke hente JSON");
    }
  
    return res.json();
  };