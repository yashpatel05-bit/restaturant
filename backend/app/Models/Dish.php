<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Dish extends Model
{
    protected $fillable = ['name', 'description', 'price', 'category_id'];

    public function images()
    {
        return $this->hasMany(DishImage::class);
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }
}
