import React, { Component, Suspense, lazy } from 'react';
import { Switch, Route, Redirect } from 'react-router-dom';

import Spinner from '../app/shared/Spinner';

// Dashboard
const Dashboard = lazy(() => import('./dashboard/Dashboard'));

// Basic UI
const Buttons = lazy(() => import('./basic-ui/Buttons'));
const Dropdowns = lazy(() => import('./basic-ui/Dropdowns'));
const Typography = lazy(() => import('./basic-ui/Typography'));

// Form Elements
const BasicElements = lazy(() => import('./form-elements/BasicElements'));

// Tables
const BasicTable = lazy(() => import('./tables/BasicTable'));

// Icons
const Mdi = lazy(() => import('./icons/Mdi'));

// Charts
const ChartJs = lazy(() => import('./charts/ChartJs'));

// Error Pages
const Error404 = lazy(() => import('./error-pages/Error404'));
const Error500 = lazy(() => import('./error-pages/Error500'));

// User Pages
const Login = lazy(() => import('./user-pages/Login'));
const Register1 = lazy(() => import('./user-pages/Register'));
const Lockscreen = lazy(() => import('./user-pages/Lockscreen'));

// Blank Page (INI SAJA YANG DIPAKAI)
const BlankPage = lazy(() => import('./general-pages/BlankPage'));

class AppRoutes extends Component {
  render() {
    return (
      <Suspense fallback={<Spinner />}>
        <Switch>

          {/* Dashboard */}
          <Route exact path="/dashboard" component={Dashboard} />

          {/* Basic UI */}
          <Route path="/basic-ui/buttons" component={Buttons} />
          <Route path="/basic-ui/dropdowns" component={Dropdowns} />
          <Route path="/basic-ui/typography" component={Typography} />

          {/* Form Elements */}
          <Route path="/form-elements/basic-elements" component={BasicElements} />

          {/* Tables */}
          <Route path="/tables/basic-table" component={BasicTable} />

          {/* Icons */}
          <Route path="/icons/mdi" component={Mdi} />

          {/* Charts */}
          <Route path="/charts/chart-js" component={ChartJs} />

          {/* User Pages */}
          <Route path="/user-pages/login-1" component={Login} />
          <Route path="/user-pages/register-1" component={Register1} />
          <Route path="/user-pages/lockscreen" component={Lockscreen} />

          {/* Errors */}
          <Route path="/error-pages/error-404" component={Error404} />
          <Route path="/error-pages/error-500" component={Error500} />

          {/* ⭐ Blank Page Kamu */}
          <Route path="/blank-page" component={BlankPage} />

          {/* Default redirect */}
          <Redirect to="/dashboard" />

        </Switch>
      </Suspense>
    );
  }
}

export default AppRoutes;
