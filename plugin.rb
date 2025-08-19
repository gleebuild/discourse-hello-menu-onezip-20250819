# frozen_string_literal: true
# name: discourse-hello-menu-onezip-20250819
# about: Adds a top-nav 'Hello' tab and a server-rendered /hello page
# version: 1.0.0
# required_version: 3.0.0

register_asset "stylesheets/common/hello.scss"

after_initialize do
  module ::DiscourseHelloMenu end

  class ::DiscourseHelloMenu::HelloController < ::ApplicationController
    skip_before_action :ensure_logged_in, raise: false
    skip_before_action :redirect_to_login_if_required, raise: false
    requires_login false

    layout "no_ember"

    def index
      render :index
    end
  end

  Discourse::Application.routes.append do
    get "/hello" => "discourse_hello_menu/hello#index"
  end
end
