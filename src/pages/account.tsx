import { useState } from 'react';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FiUser, FiShoppingBag, FiHeart, FiSettings, FiLogOut } from 'react-icons/fi';

interface Tab {
  id: string;
  name: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

export default function Account() {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs: Tab[] = [
    {
      id: 'profile',
      name: 'Profile',
      icon: <FiUser className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-medium mb-4">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">First Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  defaultValue="John"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Last Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  defaultValue="Doe"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  defaultValue="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <input
                  type="tel"
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  defaultValue="+1 (555) 123-4567"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Date of Birth</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  defaultValue="1990-01-01"
                />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-4">Address</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Street Address</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  defaultValue="123 Main St"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">City</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    defaultValue="New York"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">State</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    defaultValue="NY"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">ZIP Code</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    defaultValue="10001"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Country</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    defaultValue="United States"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors">
              Save Changes
            </button>
          </div>
        </div>
      ),
    },
    {
      id: 'orders',
      name: 'Orders',
      icon: <FiShoppingBag className="w-5 h-5" />,
      content: (
        <div>
          <h3 className="text-lg font-medium mb-4">Order History</h3>
          <div className="space-y-4">
            {/* Order Item */}
            <div className="border border-border rounded-lg p-4">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="font-medium">Order #12345</p>
                  <p className="text-sm text-text-secondary">Placed on March 15, 2024</p>
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                  Delivered
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Premium Cotton Classic Shirt</span>
                  <span>$79.99</span>
                </div>
                <div className="flex justify-between">
                  <span>Slim Fit Oxford Shirt</span>
                  <span>$69.99</span>
                </div>
                <div className="border-t border-border pt-2">
                  <div className="flex justify-between font-medium">
                    <span>Total</span>
                    <span>$149.98</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'wishlist',
      name: 'Wishlist',
      icon: <FiHeart className="w-5 h-5" />,
      content: (
        <div>
          <h3 className="text-lg font-medium mb-4">Saved Items</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Wishlist Item */}
            <div className="border border-border rounded-lg overflow-hidden">
              <div className="aspect-square relative bg-gray-100">
                <img
                  src="/images/products/shirt-1.jpg"
                  alt="Premium Cotton Classic Shirt"
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h4 className="font-medium mb-2">Premium Cotton Classic Shirt</h4>
                <p className="text-lg font-medium mb-4">$79.99</p>
                <button className="w-full px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'settings',
      name: 'Settings',
      icon: <FiSettings className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-medium mb-4">Account Settings</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Change Password</label>
                <input
                  type="password"
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Current Password"
                />
              </div>
              <div>
                <input
                  type="password"
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="New Password"
                />
              </div>
              <div>
                <input
                  type="password"
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Confirm New Password"
                />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-4">Notification Settings</h3>
            <div className="space-y-4">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                <span>Email notifications for orders</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                <span>Email notifications for promotions</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                <span>Push notifications for orders</span>
              </label>
            </div>
          </div>

          <div className="flex justify-end">
            <button className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors">
              Save Settings
            </button>
          </div>
        </div>
      ),
    },
  ];

  return (
    <>
      <Head>
        <title>Account | Clothify</title>
        <meta name="description" content="Manage your Clothify account" />
      </Head>

      <Navbar />

      <main className="pt-28 pb-16 md:pt-32 md:pb-20">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar */}
            <aside className="md:w-1/4">
              <div className="bg-surface p-6 rounded-xl sticky top-32">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                    <FiUser className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="font-medium">John Doe</h2>
                    <p className="text-sm text-text-secondary">john@example.com</p>
                  </div>
                </div>

                <nav className="space-y-2">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                        activeTab === tab.id
                          ? 'bg-primary text-white'
                          : 'text-text-secondary hover:bg-gray-100'
                      }`}
                    >
                      {tab.icon}
                      <span>{tab.name}</span>
                    </button>
                  ))}
                </nav>

                <button className="w-full flex items-center gap-3 px-4 py-2 mt-6 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                  <FiLogOut className="w-5 h-5" />
                  <span>Log Out</span>
                </button>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {tabs.find((tab) => tab.id === activeTab)?.content}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
} 