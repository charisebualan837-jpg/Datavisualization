<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\StudentController;

Route::get('/students', [StudentController::class, 'index']);
