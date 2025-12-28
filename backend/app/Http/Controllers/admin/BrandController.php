<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use App\Models\Brand;
use Illuminate\Http\Request;

class BrandController extends Controller
{
    //this method will returrn all brands
    public function index(){
        $brands = Brand::orderBy('created_at','DESC')->get();
        return response()->json([
            'status'=> 200,
            'data' => $brands
        ]);
    }

    //this method will store brands in db
    public function store(Request $request){
        $validator = Validator::make($request->all(),[
            'name' => 'required'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'errors' => $validator->errors()
            ], 400);
        }

        $brand = new Brand();
        $brand->name = $request->name;
        $brand->status = $request->status;
        $brand->save();

        return response()->json([
            'status' => 200,
            'message' => 'brand added successfully.',
            'data'=> $brand
        ], 200);
    }

    //this method will return a single brand
    public function show($id){
        $brand = Brand::find($id);

        if($brand == null){
            return response()->json([
                'status' => 404,
                'message' => 'brand not found.',
                'data'=> []
            ], 404);
        }

        return response()->json([
            'status' => 200,
            'data'=> $brand
        ], 200);
    }

    //this method will update a single brand
    public function update(Request $request, $id){
        $brand = Brand::find($id);

        if($brand == null){
            return response()->json([
                'status' => 404,
                'message' => 'brand not found.',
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

        $brand->name = $request->name;
        $brand->status = $request->status;
        $brand->save();

        return response()->json([
            'status' => 200,
            'message' => 'brand updated successfully.',
            'data'=> $brand
        ], 200);
    }

    //this method will destroy a single brand
    public function destroy($id){
        $brand = Brand::find($id);

        if($brand == null){
            return response()->json([
                'status' => 404,
                'message' => 'brand not found.',
                'data'=> []
            ], 404);
        }
        
        $brand->delete();
        return response()->json([
            'status' => 200,
            'message' => 'brand deleted successfully.'
        ], 200);
    }
}
