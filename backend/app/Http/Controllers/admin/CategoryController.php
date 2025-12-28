<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    //this method will returrn all categories
    public function index(){
        $categories = Category::orderBy('created_at','DESC')->get();
        return response()->json([
            'status'=> 200,
            'data' => $categories
        ]);
    }

    //this method will store categori in db
    public function store(Request $request){
        $validator = Validator::make($request->all(),[
            'name' => 'required',
            'status' => 'required'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'errors' => $validator->errors()
            ], 400);
        }

        $category = new Category();
        $category->name = $request->name;
        $category->status = $request->status;
        $category->save();

        return response()->json([
            'status' => 200,
            'message' => 'category added successfully.',
            'data'=> $category
        ], 200);
    }

    //this method will return a single category
    public function show($id){
        $category = Category::find($id);

        if($category == null){
            return response()->json([
                'status' => 404,
                'message' => 'category not found.',
                'data'=> []
            ], 404);
        }

        return response()->json([
            'status' => 200,
            'data'=> $category
        ], 200);
    }

    //this method will update a single category
    public function update(Request $request, $id){
        $category = Category::find($id);

        if($category == null){
            return response()->json([
                'status' => 404,
                'message' => 'category not found.',
                'data'=> []
            ], 404);
        }

        $validator = Validator::make($request->all(),[
            'name' => 'required'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'errors' => $validator->errors()
            ], 400);
        }

        $category->name = $request->name;
        $category->status = $request->status;
        $category->save();

        return response()->json([
            'status' => 200,
            'message' => 'category updated successfully.',
            'data'=> $category
        ], 200);
    }

    //this method will destroy a single category
    public function destroy($id){

        $category = Category::find($id);

        if($category == null){
            return response()->json([
                'status' => 404,
                'message' => 'category not found.',
                'data'=> []
            ], 404);
        }
        
        $category->delete();
        return response()->json([
            'status' => 200,
            'message' => 'category deleted successfully.',
            
        ], 200);
    }
}
