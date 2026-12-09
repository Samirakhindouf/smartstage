import { useEffect, useState } from 'react';
import Header from './components/Header';
import StageCard from './components/StageCard';
import { getStages, getStageById } from './services/stageService';

export default function App() {

        const [stages, setStages] = useState([]);
        const [loading, setLoading] = useState(true);
        const [erreur, setErreur] = useState('');
        const [recherche, setRecherche] = useState('');
        const [ville, setVille] = useState('');
        const [stageSelectionne, setStageSelectionne] = useState(null);
        useEffect(() => {
        async function chargerStages() {
        try {
        setStages(await getStages());
        } catch {
        setErreur('Impossible de charger les offres.');
        } finally {
        setLoading(false);
        }
        }
        chargerStages();
        }, []);
        
        const voirDetails =(stage)=>{ 
                  setStageSelectionne(stage)
        }
        const stagesFiltres = stages.filter((stage) => {
        const texte = recherche.toLowerCase();
        const correspondRecherche = stage.titre.toLowerCase().includes(texte);
        const correspondVille = ville === '' || stage.ville === ville;
        return correspondRecherche && correspondVille;
        });

return (
     <div className="min-h-screen bg-slate-50">
      <Header />

      
       
      
      <main className="mx-auto max-w-6xl px-4 py-10">
        

    <h2 className="mb-6 border-l-4 border-blue-700 pl-4 text-3xl font-extrabold text-slate-800">
      Offres de stage
    </h2>

    <div className="mb-8 grid gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-md sm:grid-cols-3">

      <input
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
        placeholder="🔍 Rechercher par titre"
        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-slate-700 outline-none
         transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-100"
      />

      <select
        value={ville}
        onChange={(e) => setVille(e.target.value)}
        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-slate-700 outline-none 
        transition focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-100"
      >
        <option value="">Toutes les villes</option>
        <option value="Casablanca">Casablanca</option>
        <option value="Rabat">Rabat</option>
        <option value="Béni Mellal">Béni Mellal</option>
      </select>

       <button
          onClick={() => {
            setRecherche('');
            setVille('');
          }}
          className="w-full rounded-lg bg-red-600 px-4 py-3 font-semibold text-white shadow-md transition
           duration-300 hover:bg-red-700 hover:shadow-lg active:scale-95"
        >
          ↻ Réinitialiser
        </button>

    </div>

    {loading && (
      <p className="rounded-lg bg-blue-50 p-5 text-center font-semibold text-blue-700">
        Chargement des offres...
      </p>
    )}

    {erreur && (
      <p className="rounded-lg border border-red-200 bg-red-50 p-4 font-medium text-red-700">
        {erreur}
      </p>
    )}

    {!loading && !erreur && (
      <>
        <p className="mb-5 inline-block rounded-lg bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
          {stagesFiltres.length} offre(s) trouvée(s)
        </p>

        {stagesFiltres.length === 0 && (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center font-medium text-slate-500">
            Aucune offre trouvée.
          </p>
        )}

        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stagesFiltres.map((stage) => (
            <StageCard
              key={stage.id}
              stage={stage}
              onVoirDetails={voirDetails}
            />
          ))}
        </section>
         

        
      </>
    )}


   {stageSelectionne && (
      <div   className='fixed left-0 top-0 z-[9999] flex h-full w-full items-center justify-center bg-black/50 p-4'
        onClick={() => setStageSelectionne(null)}>
      <div className='w-full max-w-lg rounded-xl bg-white p-6 shadow-2xl' onClick={(e)=> e.stopPropagation()}>
      
      <div className='flex items-start justify-between'>
        <h3 className="border-b border-slate-200 pb-3 text-2xl font-bold text-blue-800">
          {stageSelectionne.titre}
        </h3>
         <button
          onClick={() => setStageSelectionne(null)}
          className="rounded-full bg-slate-100 px-3 py-1 font-bold "
        >X</button>
       </div>
        <p className="mt-4 leading-7 text-slate-600">
          {stageSelectionne.description}
        </p>

        <button
          onClick={() => setStageSelectionne(null)}
          className="mt-5 rounded-lg bg-slate-800 px-6 py-2 font-medium text-white transition hover:bg-slate-950"
        >
          Fermer
        </button>
       </div>
       </div>
      
    )}
    

  </main>

   


          </div>
      );
}