import React from 'react';
import { useParams } from 'react-router-dom';
import { useDesignStore } from '../store/designStore';

export default function PreviewPage() {
  const { designId } = useParams<{ designId: string }>();
  const { currentDesign } = useDesignStore();

  if (!currentDesign) {
    return (
      <div className="container mx-auto py-12">
        <p className="text-center text-gray-600">正在加载设计...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-12">
      <div className="grid md:grid-cols-2 gap-8">
        {/* 3D Preview */}
        <div>
          <h1 className="text-3xl font-bold mb-4">3D预览</h1>
          <div className="bg-gradient-to-b from-gray-100 to-gray-200 rounded-lg p-8 flex items-center justify-center min-h-96">
            <div className="text-center">
              <div className="text-6xl mb-4">🍵</div>
              <p className="text-gray-600">3D预览（即将推出）</p>
            </div>
          </div>
        </div>

        {/* Order Section */}
        <div>
          <h1 className="text-3xl font-bold mb-4">下单</h1>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="mb-6">
              <h2 className="font-semibold text-lg mb-2">设计信息</h2>
              <p className="text-gray-600 mb-2">名称: {currentDesign.name}</p>
              <p className="text-gray-600 mb-2">元素数量: {currentDesign.elements.length}</p>
              <p className="text-gray-600">创建时间: {new Date(currentDesign.createdAt).toLocaleDateString()}</p>
            </div>

            <div className="border-t pt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                数量
              </label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 mb-6">
                <option>100个 - ¥200</option>
                <option>500个 - ¥800</option>
                <option>1000个 - ¥1500</option>
                <option>自定义数量</option>
              </select>

              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <div className="flex justify-between mb-2">
                  <span>单价:</span>
                  <span>¥2.0</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>数量:</span>
                  <span>100个</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-bold">
                  <span>总计:</span>
                  <span>¥200</span>
                </div>
              </div>

              <button className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition mb-2">
                💳 立即下单
              </button>
              <button className="w-full border-2 border-purple-600 text-purple-600 py-3 rounded-lg font-semibold hover:bg-purple-50 transition">
                ← 继续编辑
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
