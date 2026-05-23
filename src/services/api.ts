/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import axios from 'axios';
import { ScreeningData, AnalysisResults } from '../types';

const API_BASE_URL = process.env.APP_URL || '';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Screen analysis service
 * Prepares and sends multimodal data for AI analysis.
 */
export const screeningService = {
  analyze: async (data: ScreeningData): Promise<AnalysisResults> => {
    const formData = new FormData();

    // Personal Details
    formData.append('personalDetails', JSON.stringify(data.personalDetails));
    
    // Questionnaire
    formData.append('questionnaire', JSON.stringify(data.questionnaire));

    // Biomarker Images
    if (data.biomarkers.faceImage) {
      formData.append('faceImage', data.biomarkers.faceImage);
    }
    if (data.biomarkers.nailImage) {
      formData.append('nailImage', data.biomarkers.nailImage);
    }
    if (data.biomarkers.eyeImage) {
      formData.append('eyeImage', data.biomarkers.eyeImage);
    }

    // In a real scenario, we would POST to /api/analyze
    // For now, we simulate a response
    
    /*
    const response = await api.post('/api/analyze', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
    */

    // Simulated response logic
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          ironRisk: 'Moderate',
          hydration: 'Low',
          stress: 'Elevated',
          sleep: 'Poor',
          nutrition: 'Average',
          confidence: 89,
          recommendations: [
            'Increase iron-rich foods (spinach, lentils, red meat)',
            'Improve hydration: Aim for 3L+ of water daily',
            'Consider magnesium supplementation for sleep quality',
            'Physical symptoms (Pale Skin) correlate with iron markers'
          ]
        });
      }, 5000);
    });
  },
};

export default api;
