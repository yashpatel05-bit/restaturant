<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DishController extends Controller
{
    public function index(Request $request)
    {
        $query = \App\Models\Dish::with(['category', 'images']);

        if ($request->has('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('name', 'like', '%' . $request->search . '%')
                  ->orWhere('description', 'like', '%' . $request->search . '%');
            });
        }

        if ($request->has('category_id') && $request->category_id != '') {
            $query->where('category_id', $request->category_id);
        }

        return response()->json($query->paginate($request->get('per_page', 10)));
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric',
            'category_id' => 'required|exists:categories,id',
            'images.*' => 'nullable|image|max:10240',
        ]);

        $dish = \App\Models\Dish::create($request->only(['name', 'description', 'price', 'category_id']));

        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $image) {
                $path = $image->store('dishes', 'public');
                $dish->images()->create(['image_path' => $path]);
            }
        }

        return response()->json($dish->load('images'), 211);
    }

    public function show(string $id)
    {
        return response()->json(\App\Models\Dish::with(['category', 'images'])->findOrFail($id));
    }

    public function update(Request $request, string $id)
    {
        $dish = \App\Models\Dish::findOrFail($id);

        $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'sometimes|required|numeric',
            'category_id' => 'sometimes|required|exists:categories,id',
            'images.*' => 'nullable|image|max:10240',
        ]);

        $dish->update($request->only(['name', 'description', 'price', 'category_id']));

        if ($request->hasFile('images')) {
            // Option: delete old images or just add new ones?
            // Usually we add new ones and maybe provide another endpoint to delete specific images.
            // For simplicity, let's just add new ones.
            foreach ($request->file('images') as $image) {
                $path = $image->store('dishes', 'public');
                $dish->images()->create(['image_path' => $path]);
            }
        }

        return response()->json($dish->load('images'));
    }

    public function destroy(string $id)
    {
        $dish = \App\Models\Dish::findOrFail($id);
        
        // Delete physical images
        foreach ($dish->images as $image) {
            \Illuminate\Support\Facades\Storage::disk('public')->delete($image->image_path);
        }
        
        $dish->delete();

        return response()->json(['message' => 'Dish deleted']);
    }
}
