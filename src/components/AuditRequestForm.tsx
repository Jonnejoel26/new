import React, { useState } from 'react';
import { Modal } from './Modal';
import { Button } from './Button';
import { supabase, AuditRequest } from '../lib/supabase';
import { CheckCircle, Loader } from 'lucide-react';

interface AuditRequestFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuditRequestForm({ isOpen, onClose }: AuditRequestFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company_name: '',
    company_size: '',
    primary_challenge: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const companySizes = ['1-10', '11-50', '51-200', '201-500', '500+'];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const { error: submitError } = await supabase
        .from('audit_requests')
        .insert([formData as AuditRequest]);

      if (submitError) throw submitError;

      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        company_name: '',
        company_size: '',
        primary_challenge: '',
      });
    } catch (err) {
      setError('Failed to submit request. Please try again.');
      console.error('Submission error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsSuccess(false);
    setError('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Request Your Free Automation Audit">
      {isSuccess ? (
        <div className="text-center py-8 animate-fade-in">
          <div className="flex justify-center mb-6">
            <div className="bg-green-500/20 p-4 rounded-full">
              <CheckCircle className="text-green-400" size={48} />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-ivory-500 mb-4">Request Submitted!</h3>
          <p className="text-ivory-400 mb-6">
            Thank you for your interest. We will review your request and reach out within 24 hours
            to schedule your introductory call.
          </p>
          <Button onClick={handleClose}>Close</Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-ivory-500 font-semibold mb-2">
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-navy-700 border-2 border-ivory-500/30 rounded-lg text-ivory-500 focus:outline-none focus:border-ivory-500 transition-colors"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-ivory-500 font-semibold mb-2">
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-navy-700 border-2 border-ivory-500/30 rounded-lg text-ivory-500 focus:outline-none focus:border-ivory-500 transition-colors"
              placeholder="john@company.com"
            />
          </div>

          <div>
            <label htmlFor="company_name" className="block text-ivory-500 font-semibold mb-2">
              Company Name *
            </label>
            <input
              type="text"
              id="company_name"
              name="company_name"
              value={formData.company_name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-navy-700 border-2 border-ivory-500/30 rounded-lg text-ivory-500 focus:outline-none focus:border-ivory-500 transition-colors"
              placeholder="Your Company Inc."
            />
          </div>

          <div>
            <label htmlFor="company_size" className="block text-ivory-500 font-semibold mb-2">
              Company Size *
            </label>
            <select
              id="company_size"
              name="company_size"
              value={formData.company_size}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-navy-700 border-2 border-ivory-500/30 rounded-lg text-ivory-500 focus:outline-none focus:border-ivory-500 transition-colors"
            >
              <option value="">Select company size</option>
              {companySizes.map((size) => (
                <option key={size} value={size}>
                  {size} employees
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="primary_challenge" className="block text-ivory-500 font-semibold mb-2">
              Primary Operational Challenge *
            </label>
            <textarea
              id="primary_challenge"
              name="primary_challenge"
              value={formData.primary_challenge}
              onChange={handleChange}
              required
              rows={4}
              className="w-full px-4 py-3 bg-navy-700 border-2 border-ivory-500/30 rounded-lg text-ivory-500 focus:outline-none focus:border-ivory-500 transition-colors resize-none"
              placeholder="Describe your main operational challenge or bottleneck..."
            />
          </div>

          {error && (
            <div className="bg-red-500/20 border-2 border-red-500/50 rounded-lg p-4 text-red-400">
              {error}
            </div>
          )}

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader className="animate-spin" size={20} />
                Submitting...
              </>
            ) : (
              'Submit Request'
            )}
          </Button>

          <p className="text-ivory-400 text-sm text-center">
            We respect your privacy. Your information will never be shared.
          </p>
        </form>
      )}
    </Modal>
  );
}
