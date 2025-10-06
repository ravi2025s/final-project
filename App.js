var app = angular.module('registrationApp', []);

app.directive('pwCheck', [function() {
  return {
    require: 'ngModel',
    scope: { otherModelValue: '=pwCheck' },
    link: function(scope, element, attributes, ngModel) {
      ngModel.$validators.pwmatch = function(modelValue) {
        return modelValue === scope.otherModelValue;
      };
      scope.$watch('otherModelValue', function() { ngModel.$validate(); });
    }
  };
}]);

app.controller('RegistrationController', function($scope) {
  $scope.user = {};
  $scope.showPassword = false;
  $scope.strength = 0;
  $scope.strengthColor = '#e74c3c';

  $scope.checkStrength = function() {
    const val = $scope.user.password || '';
    if(val.length <= 6) { $scope.strength = 30; $scope.strengthColor = '#e74c3c'; }
    else if(val.length <= 10) { $scope.strength = 60; $scope.strengthColor = '#f1c40f'; }
    else { $scope.strength = 100; $scope.strengthColor = '#2ecc71'; }
  };

  $scope.register = function() {
    if($scope.regForm.$valid){
      alert('Registration Successful! Welcome, ' + $scope.user.name);
      $scope.user = {};
      $scope.regForm.$setPristine();
      $scope.regForm.$setUntouched();
      $scope.strength = 0;
    }
  };
});
