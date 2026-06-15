import { useEffect, useState } from "react";

/**
 * @function App fungsi untuk merender halaman
 * @returns {JSXelement}
 */
export default function App() {
  const [data, setData] = useState([]);
  const [serch, setSerch] = useState("")
  console.log(serch)

  // /**
  //  * 
  //  * @typedef {array[]} event
  //  * @function hendleSerch
  //  * @param {array} event
  //  * @returns {void}
  //  */
  function hendleSerch(event) {
    setSerch(event.target.value.toLowerCase());
  }

  // /**
  //  *  
  //  * @function filtered fungsinya untuk mencari di dalam param 1 ada ga yg sama seperti param 2
  //  * @param {array} data menjadi indikator data
  //  * @param {string} serch menjadi indikator perbandingan
  //  * @returns {array}
  //  */
  function filtered(data, serch) {
    const kata = serch.toLowerCase().replaceAll(" ", "-")
    return data.filter((item) => item.name.toLowerCase().replaceAll(" ", "-").includes(kata))
  }


  // /**
  //  * @function getData fungsi fetch data url
  //  * @returns {void}
  //  */
  useEffect(() => {
    const getData = async () => {
      try {
        const req = await fetch("https://jsonplaceholder.typicode.com/users");
        setData(await req.json());
      } catch (error) {
        console.error(error);
      }
    };
    getData();
  }, []);

  console.log(data);

  return (
    <>
      <main className="gap-5 min-h-screen bg-slate-900 text-slate-100 p-8 flex flex-col items-center">
        <h1 className="text-3xl font-bold mb-6 text-center text-purple-400">
          Isi Link: https://jsonplaceholder.typicode.com/users
        </h1>

        <div className="flex justify-center items-center w-full px-80 py-2">
          <input onChange={hendleSerch} type="text" placeholder="Masukan Contact" className=" border-purple-400 border-2 w-full rounded-2xl flex justify-center items-center p-2" />
        </div>

        <div className="w-full max-w-2xl">

          <div className="flex flex-col gap-4">
            {filtered(data, serch).map((item) => (
              <div
                key={item.id}
                className="p-4 bg-slate-800 rounded-xl border border-slate-700/50 hover:border-purple-500/50 transition-colors"
              >
                <h2 className="text-lg font-semibold text-purple-300">
                  {item.name}
                </h2>
                <p className="text-sm text-slate-400">📧 {item.email}</p>
                <p className="text-sm text-slate-400">🏢 {item.company.name}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}