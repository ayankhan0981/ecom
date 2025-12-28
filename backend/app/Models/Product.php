<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $appends = ['image_url'];

public function getImageUrlAttribute()
{
    if ($this->image == "") {
        return "";
    }

    return asset('/uploads/products/small/' . $this->image);
}
    use HasFactory;

    // Add fillable fields
    protected $fillable = [
        'title',
        'price',
        'compare_price',
        'category_id',
        'brand_id',
        'sku',
        'qty',
        'description',
        'short_description',
        'status',
        'is_featured',
        'barcode',
        'image'
    ];
}
