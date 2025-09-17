import React from 'react';

function LandingPage() {
  return (
    <div dangerouslySetInnerHTML={{ __html: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>GDPR-Compliant Freemium Platform - Empowering Developers to Build GDPR-Ready Freemium Models, Effortlessly</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
</head>
<body class="bg-white">
    <!-- Navigation -->
    <nav class="bg-white shadow-md border-b">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between h-16">
                <div class="flex items-center">
                    <div class="flex-shrink-0">
                        <h1 class="text-xl font-bold text-orange-600">GDPR-Compliant Freemium Platform</h1>
                    </div>
                </div>
                <div class="flex items-center space-x-6">
                    <a href="#products" class="text-gray-600 hover:text-gray-900">Products</a>
                    <a href="#features" class="text-gray-600 hover:text-gray-900">Features</a>
                    <a href="#reviews" class="text-gray-600 hover:text-gray-900">Reviews</a>
                    <button class="bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600">
                        Start Your Free Trial Now!
                    </button>
                </div>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <section class="bg-gradient-to-r from-orange-400 to-pink-500 text-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div class="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h1 class="text-4xl md:text-5xl font-bold mb-6">
                        Introducing the Ultimate SaaS Platform for GDPR-Compliant Freemium Business Models
                    </h1>
                    <p class="text-xl mb-8 text-orange-100">
                        Our platform provides pre-built data privacy and account management features to help you offer free trials with confidence, completely respecting user data rights including the 'right to be forgotten'.
                    </p>
                    <div class="flex flex-col sm:flex-row gap-4">
                        <button class="bg-white text-orange-500 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100">
                            Start Your Free Trial Now!
                        </button>
                        <button class="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-orange-500">
                            View Demo
                        </button>
                    </div>
                </div>
                <div class="bg-white/20 h-80 rounded-2xl flex items-center justify-center">
                    <i class="fas fa-shopping-cart text-6xl text-white/60"></i>
                </div>
            </div>
        </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-3xl font-bold text-gray-900 mb-4">Why Choose Our Product?</h2>
                <p class="text-lg text-gray-600">Features that make us stand out</p>
            </div>
            <div class="grid md:grid-cols-3 gap-8">
                
                <div class="text-center p-6 bg-gradient-to-b from-orange-50 to-pink-50 rounded-xl">
                    <div class="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <i class="fas fa-star text-orange-500 text-2xl"></i>
                    </div>
                    <h3 class="text-lg font-semibold mb-3 text-gray-900">GDPR-compliant user data management</h3>
                    <p class="text-gray-600">Our GDPR-compliant user data management feature allows you to securely handle user data, ensuring your freemium digital product fully meets regulatory requirements.</p>
                </div>
                
                <div class="text-center p-6 bg-gradient-to-b from-orange-50 to-pink-50 rounded-xl">
                    <div class="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <i class="fas fa-star text-orange-500 text-2xl"></i>
                    </div>
                    <h3 class="text-lg font-semibold mb-3 text-gray-900">Automated account deletion and data purge</h3>
                    <p class="text-gray-600">Automated account deletion and data purge empowers you to easily manage user account deletion requests, ensuring your compliance with the 'right to be forgotten' principle under GDPR.</p>
                </div>
                
                <div class="text-center p-6 bg-gradient-to-b from-orange-50 to-pink-50 rounded-xl">
                    <div class="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <i class="fas fa-star text-orange-500 text-2xl"></i>
                    </div>
                    <h3 class="text-lg font-semibold mb-3 text-gray-900">Freemium billing and trial management</h3>
                    <p class="text-gray-600">With freemium billing and trial management, you can smoothly run free trials and bill recurring subscribers without worrying about violating data privacy regulations.</p>
                </div>
                
            </div>
        </div>
    </section>

    <!-- Problem/Solution -->
    <section class="bg-gray-50 py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-3xl font-bold text-gray-900 mb-4">Transform Your Experience</h2>
            </div>
            <div class="grid md:grid-cols-2 gap-12">
                <div class="bg-white p-8 rounded-xl shadow-md">
                    <h3 class="text-2xl font-bold text-red-600 mb-6">Before</h3>
                    <div class="space-y-4">
                        
                        <div class="flex items-start">
                            <i class="fas fa-times text-red-500 mt-1 mr-3"></i>
                            <p class="text-gray-700">Balancing GDPR compliance with maintaining a freemium business model can be challenging. Our platform provides the solution for seamless user account deletion and recurring revenue management.</p>
                        </div>
                        
                    </div>
                </div>
                <div class="bg-white p-8 rounded-xl shadow-md">
                    <h3 class="text-2xl font-bold text-green-600 mb-6">After</h3>
                    <div class="space-y-4">
                        
                        <div class="flex items-start">
                            <i class="fas fa-check text-green-500 mt-1 mr-3"></i>
                            <p class="text-gray-700">With our platform, a solo founder building a productivity app can easily offer a free trial, manage user data deletion requests, and bill recurring subscribers, all while staying fully compliant with GDPR regulations.</p>
                        </div>
                        
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Testimonial -->
    <section class="py-20">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div class="bg-gradient-to-r from-orange-500 to-pink-500 p-8 rounded-2xl text-white">
                <div class="flex justify-center mb-6">
                    <div class="flex space-x-1">
                        <i class="fas fa-star text-yellow-300"></i>
                        <i class="fas fa-star text-yellow-300"></i>
                        <i class="fas fa-star text-yellow-300"></i>
                        <i class="fas fa-star text-yellow-300"></i>
                        <i class="fas fa-star text-yellow-300"></i>
                    </div>
                </div>
                <blockquote class="text-xl mb-6">
                    "As a founder, I've faced challenges in building a freemium business model that is also GDPR compliant. It was a struggle to balance user account deletion with recurring revenue. That's why I created this platform. I wanted to offer a solution to fellow founders, solo developers, and small businesses that eases the GDPR compliance process while enabling them to focus on what they do best: building their product."
                </blockquote>
                <p class="text-orange-100">- Product Creator</p>
            </div>
        </div>
    </section>

    <!-- Final CTA -->
    <section class="bg-gray-900 text-white py-20">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 class="text-3xl font-bold mb-4">Don't Wait - Get Started Today!</h2>
            <p class="text-xl mb-8 text-gray-300">Join thousands of happy customers</p>
            <div class="flex justify-center">
                <button class="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-10 py-4 rounded-full text-lg font-semibold hover:from-orange-600 hover:to-pink-600 transform hover:scale-105 transition duration-300">
                    Start Your Free Trial Now!
                </button>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-800 text-white py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p>&copy; 2024 GDPR-Compliant Freemium Platform. All rights reserved.</p>
        </div>
    </footer>
</body>
</html>` }} />
  );
}

export default LandingPage;