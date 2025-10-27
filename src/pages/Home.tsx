import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, CheckCircle, Lock, TrendingUp, Users, FileCheck } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="border-b bg-gradient-to-b from-muted/50 to-background">
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="mb-6 flex justify-center">
            <Shield className="h-20 w-20 text-primary" />
          </div>
          <h1 className="mb-4 text-5xl font-bold text-foreground">Fraud Detection System</h1>
          <p className="mx-auto mb-8 max-w-2xl text-xl text-muted-foreground">
            Secure loan application processing with advanced fraud detection technology. 
            Get approved faster with our AI-powered verification system.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" onClick={() => navigate('/apply-choice')} className="w-full sm:w-auto">
              Apply Now
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate('/login')} className="w-full sm:w-auto">
              Staff Login
            </Button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="mb-12 text-center text-3xl font-bold text-foreground">Why Choose Our Platform?</h2>
        <div className="grid gap-8 md:grid-cols-3">
          <Card>
            <CardHeader>
              <Lock className="mb-2 h-10 w-10 text-primary" />
              <CardTitle>Secure & Protected</CardTitle>
              <CardDescription>
                Your data is encrypted and protected with industry-leading security standards
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <TrendingUp className="mb-2 h-10 w-10 text-primary" />
              <CardTitle>Fast Approval</CardTitle>
              <CardDescription>
                Advanced AI technology ensures quick processing and rapid loan approvals
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CheckCircle className="mb-2 h-10 w-10 text-primary" />
              <CardTitle>Fraud Prevention</CardTitle>
              <CardDescription>
                Real-time fraud detection protects both lenders and borrowers from suspicious activities
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="border-t bg-muted/50">
        <div className="container mx-auto px-4 py-16">
          <h2 className="mb-12 text-center text-3xl font-bold text-foreground">How It Works</h2>
          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                1
              </div>
              <div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">Submit Application</h3>
                <p className="text-muted-foreground">
                  Fill out our simple loan application form with your personal and financial details
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                2
              </div>
              <div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">Automated Verification</h3>
                <p className="text-muted-foreground">
                  Our AI system instantly verifies your information and checks for any irregularities
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                3
              </div>
              <div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">Expert Review</h3>
                <p className="text-muted-foreground">
                  Flagged cases are reviewed by our team of fraud analysts for additional security
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                4
              </div>
              <div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">Get Approved</h3>
                <p className="text-muted-foreground">
                  Receive your loan approval decision quickly and securely
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="border-t">
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground">Ready to Get Started?</h2>
          <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
            Join thousands of satisfied customers who trust our secure loan application platform
          </p>
          <Button size="lg" onClick={() => navigate('/apply-choice')}>
            Apply Now
          </Button>
        </div>
      </div>

      {/* Staff Section */}
      <div className="border-t bg-muted/50">
        <div className="container mx-auto px-4 py-12">
          <div className="mx-auto max-w-3xl text-center">
            <Users className="mx-auto mb-4 h-12 w-12 text-primary" />
            <h3 className="mb-2 text-2xl font-bold text-foreground">Staff Access</h3>
            <p className="mb-6 text-muted-foreground">
              Administrators and fraud analysts can access the system to manage applications
            </p>
            <Button variant="outline" onClick={() => navigate('/login')}>
              Login to Dashboard
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
