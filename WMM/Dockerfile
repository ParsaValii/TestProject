FROM mcr.microsoft.com/dotnet/aspnet:11.0     
ARG source
ENV ASPNETCORE_ENVIRONMENT=Production
ENV DEBIAN_FRONTEND=noninteractive


RUN rm /etc/apt/sources.list.d -r \
 && echo "#deb http://security.debian.org/debian-security stretch/updates main" >> /etc/apt/sources.list \
 && echo "#deb http://deb.debian.org/debian stretch-updates main" >> /etc/apt/sources.list


#
# Installing libgdiplus by manual building with pango
#

ENV TZ=Asia/Tehran
RUN ln -snf /usr/share/zoneinfo/$TZ /etc/localtime && echo $TZ > /etc/timezone
RUN apt-get update -o Acquire::Check-Valid-Until=false \
 && apt-get install -y libsdl-pango-dev libgif-dev autoconf libtool automake build-essential gettext libglib2.0-dev libcairo2-dev libtiff-dev libexif-dev
RUN apt-get install -y git
RUN git clone https://github.com/mono/libgdiplus.git --depth 1 --branch 6.0.5


WORKDIR /libgdiplus
RUN ./autogen.sh --with-pango \
 && make \
 && make install

#
# End of installing of libgdiplus
#


# This should be after manual building
RUN apt-get install -y gss-ntlmssp libgdiplus \
 && apt-get clean

RUN ln -s /lib/x86_64-linux-gnu/libdl.so.2 /lib/x86_64-linux-gnu/libdl.so
RUN ln -s /usr/lib/libgdiplus.so /lib/x86_64-linux-gnu/libgdiplus.so

WORKDIR /app
EXPOSE 80 443
ENTRYPOINT ["dotnet", "WMM.dll"]

COPY ${source:-obj/Docker/publish} .