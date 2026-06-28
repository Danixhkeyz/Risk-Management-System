import { SearchAlert } from "lucide-react";
import { useForm } from "react-hook-form";

export default function AddRisk({ onRiskSubmit }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  return (
    <>
      <div className="p-6">
        <h1 className="text-2xl font-bold">Risk Information</h1>
        <div className="bg-white p-6 flex lg:flex-row flex-col-reverse items-center gap-6 m-6 rounded-2xl">
          {/* Risk Form */}
          <form onSubmit={handleSubmit(onRiskSubmit)} className="space-y-6">
            <label htmlFor="Title" className="font-bold">
              Title {errors.title && <span className="text-red-600">*</span>}
            </label>
            <input
              placeholder="Enter risk title"
              className="w-full p-3 border-2 border-gray-400 outline-none rounded-xl"
              {...register("title", { required: "Risk title is required" })}
            />

            <label htmlFor="Description" className="font-bold">
              Description{" "}
              {errors.description && <span className="text-red-600">*</span>}
            </label>
            <textarea
              placeholder="Describe risk"
              className="w-full p-3 h-30 border-2 border-gray-400 outline-none rounded-xl"
              {...register("description", { required: "Describe the risk" })}
            />

            <label htmlFor="categories" className="font-bold">
              Categories{" "}
              {errors.category && <span className="text-red-600">*</span>}
            </label>
            <select
              className="w-full p-3 border-2 border-gray-400 outline-none rounded-xl"
              {...register("category", { required: "Select a category" })}
            >
              <option value="">Select category</option>
              <option value="financial">Financial</option>
              <option value="operational">Operational</option>
              <option value="strategic">Strategic</option>
            </select>

            <button className=" bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold duration-300 ease-in-out cursor-poiner">
              Create Risk
            </button>
          </form>

          {/* RIGHT SIDE INFO BOX */}
          <div>
            <div className="space-y-6 bg-blue-50 border-2 border-blue-200 rounded-lg px-3 py-6 text-lg flex lg:flex-col flex-row">
              <div className="space-y-6">
                <h1 className="font-bold text-xl">About Risk</h1>
                <p>
                  A risk is any uncertain event or condition that may affect a
                  project.
                </p>
                <p>
                  Provide accurate information for better analysis and
                  mitigation recommendations.
                </p>
              </div>
              <SearchAlert className="w-30 h-30 text-blue-700 opacity-20 my-auto" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
