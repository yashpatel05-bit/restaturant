<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function index(Request $request)
    {
        $query = \App\Models\Category::query();

        if ($request->has('search')) {
            $query->where('name', 'like', '%' . $request->search . '%');
        }

        return response()->json($query->paginate($request->get('per_page', 10)));
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'image' => 'nullable|image|max:10240', // 10MB
        ]);

        $data = $request->only('name');

        if ($request->hasFile('image')) {
            try {
                \Illuminate\Support\Facades\Log::info('Attempting image storage', [
                    'name' => $request->file('image')->getClientOriginalName(),
                    'error_code' => $request->file('image')->getError(),
                    'path' => $request->file('image')->getPathname()
                ]);

                $path = $request->file('image')->store('categories', 'public');
                $data['image'] = $path;

                \Illuminate\Support\Facades\Log::info('Image stored successfully', ['path' => $path]);
            } catch (\Exception $e) {
                \Illuminate\Support\Facades\Log::error('Image storage failed', [
                    'message' => $e->getMessage(),
                    'trace' => $e->getTraceAsString()
                ]);
                return response()->json([
                    'message' => 'The image failed to save on the server.',
                    'debug' => $e->getMessage()
                ], 500);
            }
        }

        $category = \App\Models\Category::create($data);

        return response()->json($category, 211);
    }

    public function show(string $id)
    {
        return response()->json(\App\Models\Category::findOrFail($id));
    }

    public function update(Request $request, string $id)
    {
        $category = \App\Models\Category::findOrFail($id);

        $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        $data = $request->only('name');

        if ($request->hasFile('image')) {
            if ($category->image) {
                \Illuminate\Support\Facades\Storage::disk('public')->delete($category->image);
            }
            $path = $request->file('image')->store('categories', 'public');
            $data['image'] = $path;
        }

        $category->update($data);

        return response()->json($category);
    }

    public function destroy(string $id)
    {
        $category = \App\Models\Category::findOrFail($id);
        if ($category->image) {
            \Illuminate\Support\Facades\Storage::disk('public')->delete($category->image);
        }
        $category->delete();

        return response()->json(['message' => 'Category deleted']);
    }
}
