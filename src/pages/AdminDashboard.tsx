/**
 * Admin Dashboard Page
 * Shows customer management, monitoring, and data export features
 * Only accessible by admin users
 */

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Users,
  BarChart3,
  Download,
  Search,
  Eye,
  MapPin,
  Phone,
  Mail,
  User,
  Home,
  Droplets,
  Calendar,
  Settings,
  Activity,
  AlertTriangle,
  Loader2,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { sendTestEmail } from "@/services/emailService";
import { getCurrentUser, getAllUsers } from "@/services/localStorageService";

// Indian states and districts data
const statesAndDistricts: Record<string, string[]> = {
  "Karnataka": ["Bangalore Urban", "Bangalore Rural", "Mysore", "Hubli", "Mangalore"],
  "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik", "Thane"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Salem", "Trichy"],
  "Kerala": ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur", "Kollam"],
  "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Gandhinagar"],
  "Delhi": ["Central Delhi", "East Delhi", "New Delhi", "North Delhi", "South Delhi"],
};

interface CustomerDetail {
  id: string;
  user_id: string;
  full_name: string;
  email: string;
  mobile: string;
  address: string | null;
  district: string | null;
  state: string | null;
  family_members: number | null;
  water_source: string | null;
  created_at: string;
}

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  // State management
  const [activeTab, setActiveTab] = useState<"customers" | "monitoring" | "settings">("customers");
  const [customers, setCustomers] = useState<CustomerDetail[]>([]);
  const [filteredCustomers, setFilteredCustomers] = useState<CustomerDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerDetail | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Monitoring filters
  const [selectedState, setSelectedState] = useState<string>("");
  const [selectedDistrict, setSelectedDistrict] = useState<string>("");

  const [testEmailLoading, setTestEmailLoading] = useState(false);

  /**
   * Check if current user has admin role
   */
  const checkAdminAccess = async () => {
    try {
      // Check local role first as primary source of truth for this session
      const localUser = getCurrentUser();
      if (localUser && localUser.role === "admin") {
        setLoading(false);
        return;
      }

      const { data: { session } } = await supabase.auth.getSession();

      if (!session) {
        toast({
          title: "Access Denied",
          description: "Please login to access admin dashboard",
          variant: "destructive",
        });
        navigate("/auth");
        return;
      }

      // Fallback: Check admin role using has_role function in Supabase
      const { data: isAdmin, error } = await supabase.rpc("has_role", {
        _user_id: session.user.id,
        _role: "admin",
      });

      if (error || !isAdmin) {
        // If both local and supabase check fail, then redirect
        toast({
          title: "Access Denied",
          description: "You don't have admin privileges",
          variant: "destructive",
        });
        navigate("/dashboard");
        return;
      }

      setLoading(false);
    } catch (error) {
      console.error("Error checking admin access:", error);
      navigate("/auth");
    }
  };

  /**
   * Fetch all customer details from database
   */
  const fetchCustomers = async () => {
    try {
      // Always get local users for fallback
      const localUsers = getAllUsers().map(u => ({
        id: u.id,
        user_id: u.id,
        full_name: u.fullName,
        email: u.email,
        mobile: u.phone,
        address: u.address,
        state: u.state,
        district: u.district,
        family_members: Number(u.family_members || 1),
        water_source: u.water_source || "",
        created_at: u.createdAt,
        updated_at: u.createdAt,
      }));

      const { data, error } = await supabase
        .from("customer_details")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.warn("Table 'customer_details' not found, using local fallback.");
        setCustomers(localUsers as any[]);
        return;
      }

      // Merge unique entries if both exist
      const combined = [...(data || [])];
      localUsers.forEach(lu => {
        if (!combined.some(c => c.email === lu.email)) {
          combined.push(lu);
        }
      });

      setCustomers(combined);
    } catch (error) {
      console.warn("Error fetching customers:", error);
    }
  };

  // Check admin access on mount
  useEffect(() => {
    checkAdminAccess();
  }, []);

  // Fetch customers when tab changes
  useEffect(() => {
    if (activeTab === "customers") {
      fetchCustomers();
    }
  }, [activeTab]);

  // Filter customers based on search and location
  useEffect(() => {
    let filtered = customers;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (c) =>
          c.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.mobile.includes(searchQuery) ||
          c.email.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // State filter
    if (selectedState) {
      filtered = filtered.filter((c) => c.state === selectedState);
    }

    // District filter
    if (selectedDistrict) {
      filtered = filtered.filter((c) => c.district === selectedDistrict);
    }

    setFilteredCustomers(filtered);
  }, [customers, searchQuery, selectedState, selectedDistrict]);

  /**
   * Export customer data to CSV
   */
  const exportToCSV = () => {
    const dataToExport = filteredCustomers.length > 0 ? filteredCustomers : customers;

    if (dataToExport.length === 0) {
      toast({
        title: "No Data",
        description: "No customer data available to export",
        variant: "destructive",
      });
      return;
    }

    // CSV headers
    const headers = [
      "Name",
      "Email",
      "Mobile",
      "Address",
      "District",
      "State",
      "Family Members",
      "Water Source",
      "Registered Date",
    ];

    // CSV rows
    const rows = dataToExport.map((c) => [
      c.full_name,
      c.email,
      c.mobile,
      c.address || "",
      c.district || "",
      c.state || "",
      c.family_members?.toString() || "",
      c.water_source || "",
      new Date(c.created_at).toLocaleDateString(),
    ]);

    // Create CSV content
    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
    ].join("\n");

    // Download file
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `aquaadapt_customers_${new Date().toISOString().split("T")[0]}.csv`;
    link.click();

    toast({
      title: "Export Successful",
      description: `Exported ${dataToExport.length} customer records`,
    });
  };

  /**
   * View customer details in modal
   */
  const viewCustomerDetails = (customer: CustomerDetail) => {
    setSelectedCustomer(customer);
    setIsDialogOpen(true);
  };

  // Calculate statistics for monitoring
  const getStateStats = () => {
    const stats: Record<string, number> = {};
    customers.forEach((c) => {
      if (c.state) {
        stats[c.state] = (stats[c.state] || 0) + 1;
      }
    });
    return stats;
  };

  const getDistrictStats = () => {
    const stats: Record<string, number> = {};
    const filtered = selectedState
      ? customers.filter((c) => c.state === selectedState)
      : customers;

    filtered.forEach((c) => {
      if (c.district) {
        stats[c.district] = (stats[c.district] || 0) + 1;
      }
    });
    return stats;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-light-blue/20">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-aqua-accent border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-light-blue/20">
      <Navigation />

      <main className="flex-1">
        {/* Header */}
        <section className="pt-32 pb-8 bg-gradient-primary water-bg relative">
          <div className="container mx-auto px-4 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
                <p className="text-white/70">Manage customers and monitor usage analytics</p>
              </div>
              {customers.length > 0 && !String(customers[0].id).startsWith("user-") && (
                <div className="bg-ocean-blue/20 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full text-white text-xs flex items-center gap-2">
                  <Activity className="h-3 w-3 animate-pulse text-aqua-accent" />
                  Live Database Connected
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Tabs */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="flex gap-4 mb-8">
              <Button
                variant={activeTab === "customers" ? "cta" : "outline"}
                onClick={() => setActiveTab("customers")}
                className="gap-2"
              >
                <Users className="h-4 w-4" />
                Customer Details
              </Button>
              <Button
                variant={activeTab === "monitoring" ? "cta" : "outline"}
                onClick={() => setActiveTab("monitoring")}
                className="gap-2"
              >
                <BarChart3 className="h-4 w-4" />
                Monitoring
              </Button>
              <Button
                variant={activeTab === "settings" ? "cta" : "outline"}
                onClick={() => setActiveTab("settings")}
                className="gap-2"
              >
                <Settings className="h-4 w-4" />
                System Settings
              </Button>
            </div>

            {/* Customers Tab */}
            {activeTab === "customers" && (
              <Card variant="elevated">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-aqua-accent" />
                    All Customers ({filteredCustomers.length})
                  </CardTitle>
                  <Button onClick={exportToCSV} variant="outline" className="gap-2">
                    <Download className="h-4 w-4" />
                    Export CSV
                  </Button>
                </CardHeader>
                <CardContent>
                  {/* Search Bar */}
                  <div className="relative mb-6">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by name, mobile, or email..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>

                  {/* Customer Table */}
                  <div className="rounded-lg border overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Mobile</TableHead>
                          <TableHead>State</TableHead>
                          <TableHead>District</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredCustomers.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                              No customers found
                            </TableCell>
                          </TableRow>
                        ) : (
                          filteredCustomers.map((customer) => (
                            <TableRow key={customer.id}>
                              <TableCell className="font-medium">{customer.full_name}</TableCell>
                              <TableCell>{customer.mobile}</TableCell>
                              <TableCell>{customer.state || "-"}</TableCell>
                              <TableCell>{customer.district || "-"}</TableCell>
                              <TableCell className="text-right">
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => viewCustomerDetails(customer)}
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Monitoring Tab */}
            {activeTab === "monitoring" && (
              <div className="space-y-6">
                {/* Filters */}
                <Card variant="elevated">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-aqua-accent" />
                      Geographic Filters
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">State</label>
                        <Select value={selectedState} onValueChange={(val) => {
                          setSelectedState(val);
                          setSelectedDistrict("");
                        }}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select State" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="">All States</SelectItem>
                            {Object.keys(statesAndDistricts).map((state) => (
                              <SelectItem key={state} value={state}>
                                {state}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">District</label>
                        <Select
                          value={selectedDistrict}
                          onValueChange={setSelectedDistrict}
                          disabled={!selectedState}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select District" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="">All Districts</SelectItem>
                            {selectedState &&
                              statesAndDistricts[selectedState]?.map((district) => (
                                <SelectItem key={district} value={district}>
                                  {district}
                                </SelectItem>
                              ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Stats Grid */}
                <div className="grid md:grid-cols-3 gap-6">
                  <Card variant="elevated">
                    <CardContent className="p-6 text-center">
                      <Users className="h-10 w-10 text-aqua-accent mx-auto mb-3" />
                      <p className="text-3xl font-bold text-deep-blue">{customers.length}</p>
                      <p className="text-muted-foreground">Total Customers</p>
                    </CardContent>
                  </Card>
                  <Card variant="elevated">
                    <CardContent className="p-6 text-center">
                      <MapPin className="h-10 w-10 text-leaf-green mx-auto mb-3" />
                      <p className="text-3xl font-bold text-deep-blue">
                        {Object.keys(getStateStats()).length}
                      </p>
                      <p className="text-muted-foreground">States Covered</p>
                    </CardContent>
                  </Card>
                  <Card variant="elevated">
                    <CardContent className="p-6 text-center">
                      <BarChart3 className="h-10 w-10 text-lime-green mx-auto mb-3" />
                      <p className="text-3xl font-bold text-deep-blue">
                        {Object.keys(getDistrictStats()).length}
                      </p>
                      <p className="text-muted-foreground">Districts Active</p>
                    </CardContent>
                  </Card>
                </div>

                {/* State-wise Distribution */}
                <Card variant="elevated">
                  <CardHeader>
                    <CardTitle>Usage by {selectedState ? "District" : "State"}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {Object.entries(selectedState ? getDistrictStats() : getStateStats())
                        .sort((a, b) => b[1] - a[1])
                        .map(([location, count]) => (
                          <div key={location} className="flex items-center gap-4">
                            <div className="w-32 text-sm font-medium truncate">{location}</div>
                            <div className="flex-1 h-4 bg-muted rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-ocean-blue to-aqua-accent rounded-full"
                                style={{
                                  width: `${(count / customers.length) * 100}%`,
                                }}
                              />
                            </div>
                            <div className="w-12 text-right text-sm font-semibold">{count}</div>
                          </div>
                        ))}
                      {Object.keys(selectedState ? getDistrictStats() : getStateStats()).length === 0 && (
                        <p className="text-center text-muted-foreground py-8">
                          No data available for the selected filters
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <div className="space-y-6">
                <Card variant="elevated">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="h-5 w-5 text-aqua-accent" />
                      Email Service Diagnostics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-muted p-4 rounded-xl mb-6">
                      <div className="flex items-start gap-4">
                        <Activity className="h-6 w-6 text-ocean-blue mt-1" />
                        <div>
                          <p className="font-semibold text-deep-blue">Twilio Email Health Check</p>
                          <p className="text-sm text-muted-foreground mt-1">
                            Use this tool to verify your Twilio SendGrid configuration in Supabase. This will attempt to send a test email to your registered account email.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-4">
                      <div className="p-4 rounded-xl border border-border bg-white">
                        <h4 className="font-medium mb-2 flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4 text-warning-orange" />
                          SendGrid Requirements
                        </h4>
                        <ul className="text-sm text-muted-foreground space-y-2 list-disc pl-5">
                          <li><strong>Local Relay</strong>: Email service is now running on your local Node server (Port 5000).</li>
                          <li><strong>Self-Contained</strong>: API keys are integrated directly. No Supabase secrets or Docker needed.</li>
                          <li><strong>Direct Testing</strong>: Click below to verify your Twilio SendGrid connection instantly.</li>
                        </ul>
                      </div>

                      <Button
                        onClick={async () => {
                          setTestEmailLoading(true);
                          try {
                            const { data: { user: supabaseUser } } = await supabase.auth.getUser();
                            const localUser = getCurrentUser();
                            const targetEmail = supabaseUser?.email || localUser?.email;

                            if (!targetEmail) throw new Error("Could not find your email");

                            const success = await sendTestEmail(targetEmail);

                            if (!success) throw new Error("Failed to send test email. Check browser console.");

                            toast({
                              title: "Test Successful",
                              description: "Direct SendGrid verification email sent to " + targetEmail,
                            });
                          } catch (err: any) {
                            console.error("Test email error:", err);
                            toast({
                              title: "Test Failed",
                              description: err.message || "Failed to send test email.",
                              variant: "destructive",
                            });
                          } finally {
                            setTestEmailLoading(false);
                          }
                        }}
                        disabled={testEmailLoading}
                        className="w-fit gap-2"
                      >
                        {testEmailLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
                        Send Test Email
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </section>

        {/* Customer Detail Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-aqua-accent" />
                Customer Details
              </DialogTitle>
            </DialogHeader>
            {selectedCustomer && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-light-blue rounded-lg">
                  <User className="h-5 w-5 text-ocean-blue" />
                  <div>
                    <p className="text-sm text-muted-foreground">Full Name</p>
                    <p className="font-medium">{selectedCustomer.full_name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-light-blue rounded-lg">
                  <Mail className="h-5 w-5 text-ocean-blue" />
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">{selectedCustomer.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-light-blue rounded-lg">
                  <Phone className="h-5 w-5 text-ocean-blue" />
                  <div>
                    <p className="text-sm text-muted-foreground">Mobile</p>
                    <p className="font-medium">{selectedCustomer.mobile}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-light-blue rounded-lg">
                  <Home className="h-5 w-5 text-ocean-blue" />
                  <div>
                    <p className="text-sm text-muted-foreground">Address</p>
                    <p className="font-medium">
                      {selectedCustomer.address || "-"}
                      {selectedCustomer.district && `, ${selectedCustomer.district}`}
                      {selectedCustomer.state && `, ${selectedCustomer.state}`}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-light-blue rounded-lg">
                  <Users className="h-5 w-5 text-ocean-blue" />
                  <div>
                    <p className="text-sm text-muted-foreground">Family Members</p>
                    <p className="font-medium">{selectedCustomer.family_members || "-"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-light-blue rounded-lg">
                  <Droplets className="h-5 w-5 text-ocean-blue" />
                  <div>
                    <p className="text-sm text-muted-foreground">Water Source</p>
                    <p className="font-medium">{selectedCustomer.water_source || "-"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-light-blue rounded-lg">
                  <Calendar className="h-5 w-5 text-ocean-blue" />
                  <div>
                    <p className="text-sm text-muted-foreground">Registered On</p>
                    <p className="font-medium">
                      {new Date(selectedCustomer.created_at).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

      </main>

      <Footer />
    </div>
  );
};

export default AdminDashboard;
