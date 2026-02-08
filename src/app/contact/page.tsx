import './contact.css';
import { data } from "@/lib/service/data";

type Person = {
  id: string;
  name: string;
  text: string;
};

export default async function Page() {
  
    const myData = await data();
    console.log("paul")

    return (

      <div className="py-20 px-10 flex items-center justify-center">

        {myData.contact?.people && (

          <div className="space-y-12 ml-29">

            {myData.contact.people.map((p: Person) => (

              <div key={p.id} className="max-w-3xl">
                <h2 className="text-3xl font-quicksand font-bold mb-4 text-white">{p.name}</h2>
                <p className="text-lg leading-relaxed font-quicksand whitespace-pre-line text-white">{p.text}</p>

                
              </div>
            ))}
            
          </div>
        )}
      </div>
    );
  
  }
