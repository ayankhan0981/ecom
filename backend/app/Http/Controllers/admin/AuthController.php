<?php

namespace App\Http\Controllers\Admin; // note: Admin with capital A is recommended

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AuthController extends Controller
{
    public function authenticate(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email'    => 'required|email',
            'password' => 'required'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'errors' => $validator->errors()
            ], 400);
        }

        // Attempt login
        if (Auth::attempt(['email' => $request->email, 'password' => $request->password])) {

            $user = Auth::user(); // simpler than finding by id

            if ($user->role === 'admin') {

                // create token (make sure User model uses HasApiTokens trait)
                $token = $user->createToken('admin-token')->plainTextToken;

                return response()->json([
                    'status' => 200,
                    'token'  => $token,
                    'id'     => $user->id,
                    'name'   => $user->name,
                ], 200);
            }

            return response()->json([
                'status'  => 403,
                'message' => 'You are not authorized to access admin panel.'
            ], 403);
        }

        return response()->json([
            'status'  => 401,
            'message' => 'Either email/password is incorrect.'
        ], 401);
    }
}
