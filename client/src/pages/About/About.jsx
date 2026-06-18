const About = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">About ElectroMart</h1>

      <div className="space-y-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-8 border border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Who We Are</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            ElectroMart is your premier destination for cutting-edge electric products. Founded in 2020, we've been committed to bringing the best technology products directly to your doorstep. From smartphones to smart home devices, we curate a selection of products that meet the highest standards of quality and innovation.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-8 border border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Our Mission</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            To make premium electric products accessible to everyone. We believe technology should enhance your life without breaking the budget. That's why we partner directly with manufacturers to offer competitive prices while maintaining exceptional quality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-100 dark:border-gray-700 text-center">
            <div className="text-3xl mb-3">🎯</div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">Quality First</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Every product is tested and verified before reaching you.</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-100 dark:border-gray-700 text-center">
            <div className="text-3xl mb-3">🌍</div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">Global Reach</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Serving customers across 50+ countries worldwide.</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-100 dark:border-gray-700 text-center">
            <div className="text-3xl mb-3">⚡</div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">Fast Delivery</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Same-day dispatch on all orders placed before 2 PM.</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-xl p-8 text-white text-center">
          <h2 className="text-xl font-bold mb-3">Join Our Community</h2>
          <p className="text-primary-100 mb-4">Stay updated with the latest products, deals, and tech news.</p>
          <p className="font-semibold">10,000+ Happy Customers Worldwide</p>
        </div>
      </div>
    </div>
  );
};

export default About;