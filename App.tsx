/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ScamRating = 'SAFE' | 'SUSPICIOUS' | 'SCAM';

export interface ScamAnalysis {
  rating: ScamRating;
  score: number; // 0 to 100
  type: string; // phishing, pig_butchering, romance_scam, fake_investment, impersonation, rug_pull, urgency, other, safe
  reason: string;
  recommendedAction: string;
  threatIndicators: string[];
}

export interface FdnaMetrics {
  walletCreationAge: number; // hours/days (0 = new, 100 = old/trusted)
  deviceFingerprintShift: number; // 0 to 100
  typingCadenceAnomaly: number; // 0 to 100
  transactionTimingVariance: number; // 0 to 100
  gasFeeAnomalies: number; // 0 to 100
  crossChainBridgingFreq: number; // 0 to 100
  microTxProbing: number; // 0 to 100
  socialEngineeringMatch: number; // 0 to 100
}

export interface FdnaResult {
  hash: string;
  similarityScore: number;
  matchedCampaign?: string;
  isQuarantined: boolean;
  threatDescription: string;
  riskRating: ScamRating;
  metrics: FdnaMetrics;
}

export interface WalletRiskAnalysis {
  address: string;
  chain: string;
  riskScore: number; // 0 to 100
  isNew: boolean;
  ageInDays: number;
  txCount: number;
  balanceEth: number;
  isBlacklisted: boolean;
  blacklistedSource?: string;
  recentPatterns: string[];
  recommendation: string;
  scamType?: string;
}
