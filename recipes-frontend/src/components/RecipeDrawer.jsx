export default function RecipeDrawer({ recipe, onClose }) {
    if (!recipe) return null;
    const n = recipe.nutrients || {};
  
    return (
      <aside className="fixed right-0 top-0 w-96 h-full bg-white shadow-xl p-6 overflow-y-auto transition">
        <div className="flex justify-between items-center border-b pb-2 mb-4">
          <h3 className="text-xl font-bold">{recipe.title}</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-500 text-lg"
          >
            ✕
          </button>
        </div>
  
        <div className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm mb-4">
          {recipe.cuisine || "Unknown cuisine"}
        </div>
  
        <p className="mb-4">
          <b>Description:</b> {recipe.description || "—"}
        </p>
  
        <details className="mb-4">
          <summary className="cursor-pointer font-semibold">
            ⏱ Total Time: {recipe.total_time ?? "—"} mins
          </summary>
          <div className="mt-2 text-sm text-gray-600">
            <div>Prep Time: {recipe.prep_time ?? "—"} mins</div>
            <div>Cook Time: {recipe.cook_time ?? "—"} mins</div>
          </div>
        </details>
  
        <h4 className="font-semibold mb-2">Nutrition</h4>
        <table className="w-full text-sm border">
          <tbody>
            {[
              ["Calories", n.calories],
              ["Carbs", n.carbohydrateContent],
              ["Cholesterol", n.cholesterolContent],
              ["Fiber", n.fiberContent],
              ["Protein", n.proteinContent],
              ["Saturated Fat", n.saturatedFatContent],
              ["Sodium", n.sodiumContent],
              ["Sugar", n.sugarContent],
              ["Fat", n.fatContent],
            ].map(([k, v]) => (
              <tr key={k} className="border-t">
                <td className="py-1 px-2 font-medium">{k}</td>
                <td className="py-1 px-2">{v ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </aside>
    );
  }
  