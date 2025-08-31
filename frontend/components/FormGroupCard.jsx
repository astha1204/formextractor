import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import * as Icons from 'lucide-react';

export default function FormGroupCard({ group, onFormSelect }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedForm, setSelectedForm] = useState('');

  // dynamically resolve the icon component
  const IconComponent = Icons[group.icon] || null;

  const handleFormChange = (formId) => {
    setSelectedForm(formId);
    const form = group.forms.find((f) => f.id === formId);
    if (form) {
      setTimeout(() => onFormSelect(form), 100);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
      {/* Group Header */}
      <div
        className="p-6 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center">
              {IconComponent && <IconComponent className="w-6 h-6 text-blue-600" />}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{group.name}</h3>
              <p className="text-sm text-gray-600">{group.description}</p>
              <p className="text-xs text-gray-500 mt-1">{group.forms.length} forms available</p>
            </div>
          </div>
          <div className="flex-shrink-0">
            {isExpanded ? (
              <ChevronDown className="w-5 h-5 text-gray-400 transition-transform duration-200" />
            ) : (
              <ChevronRight className="w-5 h-5 text-gray-400 transition-transform duration-200" />
            )}
          </div>
        </div>
      </div>

      {/* Dropdown Content */}
      {isExpanded && (
        <div className="border-t border-gray-100 bg-gray-50 p-6">
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Form Type:
            </label>
            <select
              value={selectedForm}
              onChange={(e) => handleFormChange(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            >
              <option value="">Choose a form...</option>
              {group.forms.map((form) => (
                <option key={form.id} value={form.id}>
                  {form.name} - {form.description}
                </option>
              ))}
            </select>

            {/* Form Preview Cards */}
            <div className="grid grid-cols-1 gap-2 mt-4">
              {group.forms.map((form) => {
                const FormIcon = Icons[form.icon] || null;
                return (
                  <button
                    key={form.id}
                    onClick={() => handleFormChange(form.id)}
                    className="flex items-center space-x-3 p-3 bg-white rounded-lg hover:bg-blue-50 transition-colors border border-gray-200 hover:border-blue-200 text-left"
                  >
                    <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      {FormIcon && <FormIcon className="w-4 h-4 text-gray-600" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{form.name}</p>
                      <p className="text-xs text-gray-600 truncate">{form.description}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
