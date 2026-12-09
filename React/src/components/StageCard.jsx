export default function StageCard({ stage, onVoirDetails }) {

 return (
        <article className="rounded-2xl border border-blue-200 bg-white p-6 shadow-lg hover:shadow-xl transition-all  
        duration-300 hover:-translate-y-2 hover:shadow-xl cursor-pointer">
            <h3 className="text-lg font-semibold text-slate-900">  
                {stage.titre} 
            </h3>
            <p className="mt-2 text-sm text-slate-600">
               {stage.entreprise} — {stage.ville}
            </p>
            <p className="mt-2 text-sm">
                {stage.domaine}
            </p>
            <p className="mt-1 text-sm">Durée : {stage.duree}</p>
            <button
                onClick={() => onVoirDetails(stage)}
                className="mt-4 rounded-lg bg-gray-700 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-800 transition"
                >      Voir les détails
        </button>
        </article>
 );
}