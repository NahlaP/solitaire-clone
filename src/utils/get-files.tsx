export async function getFiles(links: string[]) {

  try {

    const files = await Promise.all(
      links.map(async (link) => {
        const res = await fetch(link);
        const blob = await res.blob();
        
        const file = new File([blob], link.split('/').pop() || 'file', {
          type: blob.type
        });

        return Object.assign(file, { preview: URL.createObjectURL(file) });
      })
    );

    return files;

  } catch (err) {
    return new Error("Something went wrong");
  }
}