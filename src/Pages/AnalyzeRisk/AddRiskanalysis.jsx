import React from "react";
import { useForm } from "react-hook-form";

export default function AddRiskanalysis({ onNext }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  return (
    <>
      <form action="" onSubmit={handleSubmit(onNext)}>
        <div className="space-y-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="font-bold">
              Team Size{" "}
              {errors.teamSize && <span className="text-red-600">*</span>}
            </label>

            <input
              type="number"
              className="w-full h-12 px-4 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
              {...register("teamSize", { required: true })}
            />
          </div>

          <div>
            <label className="font-bold">
              Team Experience{" "}
              {errors.teamExperience && <span className="text-red-600">*</span>}
            </label>

            <input
              type="number"
              className="w-full h-12 px-4 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
              {...register("teamExperience", { required: true })}
            />
          </div>

          <div>
            <label className="font-bold">
              Duration{" "}
              {errors.duration && <span className="text-red-600">*</span>}
            </label>

            <input
              type="number"
              className="w-full h-12 px-4 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
              {...register("duration", { required: true })}
            />
          </div>

          <div>
            <label className="font-bold">
              Impact {errors.impact && <span className="text-red-600">*</span>}
            </label>

            <input
              type="number"
              className="w-full h-12 px-4 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
              {...register("impact", { required: true })}
            />
          </div>

          <div>
            <label className="font-bold">
              Likelihood{" "}
              {errors.likelihood && <span className="text-red-600">*</span>}
            </label>

            <input
              type="number"
              className="w-full h-12 px-4 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
              {...register("likelihood", { required: true })}
            />
          </div>

          <div>
            <label className="font-bold">
              Requirement Stability{" "}
              {errors.requirementStability && (
                <span className="text-red-600">*</span>
              )}
            </label>

            <select
              className="w-full h-12 px-4 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
              {...register("requirementStability", { required: true })}
            >
              <option value="">Select requirement stability</option>
              <option value="stable">Stable</option>
              <option value="unstable">Unstable</option>
            </select>
          </div>

          <div>
            <label className="font-bold">
              Complexity{" "}
              {errors.complexity && <span className="text-red-600">*</span>}
            </label>

            <select
              className="w-full h-12 px-4 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
              {...register("complexity", { required: "true" })}
            >
              <option value="">Select Complexity</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
        </div>
        <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold">
          Next
        </button>
      </form>
    </>
  );
}
